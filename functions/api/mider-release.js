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
    return Response.json({ error: "Informasi rilis belum tersedia." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" }
    });
  }

  const releases = await response.json();
  const release = releases.find(item =>
    !item.draft && (item.assets || []).some(asset => asset.name.toLowerCase() === "mider.apk")
  );

  if (!release) {
    return Response.json({ error: "Belum ada APK rilis yang dipublikasikan." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" }
    });
  }

  const apk = release.assets.find(asset => asset.name.toLowerCase() === "mider.apk");
  return Response.json({
    tag_name: release.tag_name,
    name: release.name,
    published_at: release.published_at,
    prerelease: release.prerelease,
    body: release.body || "",
    assets: [{
      name: apk.name,
      size: apk.size,
      browser_download_url: "/download/apk"
    }]
  }, {
    headers: {
      "Cache-Control": "public, max-age=60, s-maxage=60",
      "Access-Control-Allow-Origin": "https://mider.my.id"
    }
  });
}
