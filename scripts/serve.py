import http.server, socketserver, functools

DIRECTORY = "/Users/mac/Desktop/Vibe coding合集/江流丝语_v1"
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DIRECTORY)

class TCP(socketserver.TCPServer):
    allow_reuse_address = True

with TCP(("127.0.0.1", 8099), Handler) as httpd:
    print("serving", DIRECTORY, "on http://127.0.0.1:8099")
    httpd.serve_forever()
