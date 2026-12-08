export async function onRequest() {
  const response = await fetch("https://api.github.com/repos/seruitapps-svg/mider-downloads/releases?per_page=10", {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "Mider-Official-Download"
    },
    cf: { cacheTtl: 60, cacheEverything: true }
  });

  if (!response.ok) {
    return new Response("Unduhan Mider sementara tidak tersedia. Silakan coba kembali.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }

  const releases = await response.json();
  const release = releases.find(item =>
    !item.draft && (item.assets || []).some(asset => asset.name.toLowerCase() === "mider.apk")
  );
  const apk = release?.assets?.find(asset => asset.name.toLowerCase() === "mider.apk");

  if (!apk?.browser_download_url) {
    return new Response("APK resmi terbaru belum tersedia. Silakan coba kembali.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }

  return Response.redirect(apk.browser_download_url, 302);
}
