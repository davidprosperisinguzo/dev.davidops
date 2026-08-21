// Replaces what `try_files $uri $uri/ $uri.html` did under Nginx.
//
// CloudFront's default_root_object only covers the distribution root, so
// without this a request for /blog/ reaches S3 as the key "blog/", which
// does not exist, and the viewer gets a 403. Runs on viewer-request.
function handler(event) {
    var request = event.request;
    var uri = request.uri;

    if (uri.endsWith('/')) {
        request.uri = uri + 'index.html';
    } else if (!uri.includes('.')) {
        // Extensionless path: treat it as a directory.
        request.uri = uri + '/index.html';
    }

    return request;
}
