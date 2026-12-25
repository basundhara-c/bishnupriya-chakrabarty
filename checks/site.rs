use std::fs;
#[test]
fn renders_artist_in_static_html() {
    let html = fs::read_to_string(".next/server/app/index.html").expect("Run bun run build first");
    assert!(html.contains("<h1"));
    assert!(html.contains("Bishnupriya Chakrabarty"));
    assert!(html.contains("Hindustani Classical Vocalist"));
}
