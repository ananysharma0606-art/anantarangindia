#!/usr/bin/env python3
"""
Anantrang Marketplace - Local Prototype Runner
Runs a local HTTP server and automatically opens the browser.
"""
import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 5173
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        # Clean terminal output
        sys.stderr.write("%s - - [%s] %s\n" %
                         (self.address_string(),
                          self.log_date_time_string(),
                          format%args))

def run():
    os.chdir(DIRECTORY)
    # Enable address reuse
    socketserver.TCPServer.allow_reuse_address = True
    
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            url = f"http://localhost:{PORT}"
            print("=" * 65)
            print("  🧵 ANANTRANG - ONLINE MARKETPLACE PROTOTYPE")
            print("  'From the city of weavers to your home'")
            print("=" * 65)
            print(f"  ➜ Local Server: {url}")
            print(f"  ➜ Launch City: Panipat, Haryana (22 Direct Handloom Items)")
            print(f"  ➜ Status: Ready for University Presentation Demo")
            print("=" * 65)
            print("  Press Ctrl+C to stop the server\n")
            
            # Automatically open browser
            try:
                webbrowser.open(url)
            except Exception:
                pass
                
            httpd.serve_forever()
    except OSError as e:
        if e.errno == 98 or e.errno == 10048: # Port already in use
            ALT_PORT = 3000
            print(f"Port {PORT} in use, trying {ALT_PORT}...")
            with socketserver.TCPServer(("", ALT_PORT), Handler) as httpd:
                url = f"http://localhost:{ALT_PORT}"
                print(f"Server started at {url}")
                try:
                    webbrowser.open(url)
                except Exception:
                    pass
                httpd.serve_forever()
        else:
            raise e

if __name__ == "__main__":
    try:
        run()
    except KeyboardInterrupt:
        print("\nStopping Anantrang local server. Goodbye!")
        sys.exit(0)
