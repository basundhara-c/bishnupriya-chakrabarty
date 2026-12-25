use std::collections::HashSet;
use std::fs;

fn built(path: &str) -> String {
    fs::read_to_string(format!(".next/server/app/{path}"))
        .unwrap_or_else(|_| panic!("Missing {path}. Run bun run build first."))
}
fn between<'a>(text: &'a str, left: &str, right: &str) -> &'a str {
    text.split_once(left)
        .unwrap_or_else(|| panic!("Missing {left}"))
        .1
        .split_once(right)
        .unwrap_or_else(|| panic!("Unclosed {left}"))
        .0
}
fn site() -> String {
    between(&built("index.html"), "rel=\"canonical\" href=\"", "\"")
        .trim_end_matches('/')
        .to_owned()
}

#[test]
fn accessible_home_without_autoplay() {
    let home = built("index.html");
    assert!(home.contains("Bishnupriya Chakrabarty · Hindustani Classical Vocalist"));
    assert_eq!(home.matches("<h1").count(), 1);
    assert!(home.contains("\"@type\":\"ProfilePage\""));
    assert!(home.contains("aria-label=\"Pause animation\""));
    assert!(home.contains("aria-label=\"Tanpura drone\""));
    assert!(!home.contains("<iframe"));
    for section in ["home", "music", "artist", "performances", "teaching"] {
        assert!(home.contains(&format!("id=\"{section}\"")));
        assert!(home.contains(&format!("href=\"#{section}\"")));
    }
}
#[test]
fn sitemap_and_robots_use_production_origin() {
    let url = site();
    assert_eq!(url, "https://bishnupriyasangeet.com");
    let robots = built("robots.txt.body");
    assert!(robots.contains(&format!("Sitemap: {url}/sitemap.xml")));
    assert!(robots.contains("Allow: /"));
    let xml = built("sitemap.xml.body");
    assert!(xml.contains(&format!("<loc>{url}/</loc>")));
    assert_eq!(xml.matches(&format!("<image:loc>{url}/")).count(), 2);
    assert_eq!(xml.matches("<url>").count(), 16);
    assert_eq!(xml.matches("<video:video>").count(), 15);
    assert_eq!(xml.matches(&format!("<loc>{url}/")).count(), 16);
    assert!(xml.contains("Shree, Bihag &amp; Thumri"));
    assert!(!xml.contains(" & "));
}
#[test]
fn all_recordings_match_their_players_credits_and_images() {
    let map = built("sitemap.xml.body");
    let mut ids = HashSet::new();
    let mut pages = HashSet::new();
    let origin = site();
    let full = built("llms-full.txt.body");
    let short = built("llms.txt.body");
    for entry in map.split("<url>").skip(2) {
        let url = between(entry, "<loc>", "</loc>");
        let path = url.strip_prefix(&origin).unwrap();
        assert!(pages.insert(path) && path.starts_with("/recordings/"));
        let page = built(&format!("{}.html", &path[1..]));
        let embed = between(entry, "<video:player_loc>", "</video:player_loc>");
        let id = embed
            .strip_prefix("https://www.youtube-nocookie.com/embed/")
            .unwrap();
        assert!(ids.insert(id) && id.len() == 11);
        assert!(page.contains(&format!("rel=\"canonical\" href=\"{url}\"")));
        assert!(page.contains(&format!("src=\"{embed}?")));
        assert!(page.contains("\"@type\":\"VideoObject\""));
        assert!(short.contains(url) && full.contains(url));
        assert!(full.contains(&format!("https://www.youtube.com/watch?v={id}")));
        let duration = between(entry, "<video:duration>", "</video:duration>");
        assert!(page.contains(&format!("\"duration\":\"PT{duration}S\"")));
        let image = between(entry, "<video:thumbnail_loc>", "</video:thumbnail_loc>");
        assert_eq!(image, format!("{origin}/recordings/{id}.webp"));
        let bytes = fs::read(format!("public/recordings/{id}.webp")).unwrap();
        assert_eq!(&bytes[8..12], b"WEBP");
    }
    assert_eq!(ids.len(), 15);
}
#[test]
fn guides_have_aliases_and_attribution() {
    for file in ["llms.txt.body", "llms-full.txt.body"] {
        let guide = built(file);
        assert_eq!(guide, built(&format!(".{file}")));
        assert!(guide.starts_with("# Bishnupriya Chakrabarty"));
    }
    let full = built("llms-full.txt.body");
    for s in [
        "Purnima Chowdhury",
        "Mishra Pilu",
        "Swaraatma",
        "chhandayan.org",
        "2021",
        "Rotterdam",
    ] {
        assert!(full.contains(s));
    }
}
#[test]
fn share_images_and_metadata_agree() {
    let home = built("index.html");
    assert!(home.contains("name=\"twitter:card\" content=\"summary_large_image\""));
    for (asset, w, h) in [("og.jpg", 1200, 630), ("og-square.jpg", 600, 600)] {
        let img = fs::read(format!("public/{asset}")).unwrap();
        assert!(img.len() < 500_000);
        assert_eq!(&img[0..2], &[255, 216]);
        let frame = img
            .windows(2)
            .position(|x| x == [255, 192] || x == [255, 194])
            .unwrap();
        let dimension = |n: usize| u16::from_be_bytes([img[frame + n], img[frame + n + 1]]);
        assert_eq!((dimension(7), dimension(5)), (w, h));
        assert!(home.contains(&format!(
            "property=\"og:image\" content=\"{}/{asset}\"",
            site()
        )));
        assert!(home.contains(&format!("property=\"og:image:width\" content=\"{w}\"")));
        assert!(home.contains(&format!("property=\"og:image:height\" content=\"{h}\"")));
    }
}
#[test]
fn favicon_and_touch_icons_exist_at_declared_sizes() {
    let html = built("index.html");
    for path in ["/icon.svg", "/favicon.ico", "/icon-180.png", "/icon-32.png"] {
        assert!(html.contains(&format!("href=\"{path}\"")));
        assert!(fs::metadata(format!("public{path}")).unwrap().len() > 100);
    }
    for size in [16, 32, 48, 180, 192, 512] {
        let png = fs::read(format!("public/icon-{size}.png")).unwrap();
        for start in [16, 20] {
            assert_eq!(
                u32::from_be_bytes(png[start..start + 4].try_into().unwrap()),
                size
            );
        }
    }
}
