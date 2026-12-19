	export const config = {
  runtime: 'edge',
};

export default async function handler(request) {
  const url = new URL(request.url);
  url.hostname = 'generativelanguage.googleapis.com';
  url.protocol = 'https:';
  url.port = '';

  const newReq = new Request(url.toString(), {
    method: request.method,
    headers: request.headers,
    body: request.body,
  });

  return fetch(newReq);
}
