#define _POSIX_C_SOURCE 200809L

#include <arpa/inet.h>
#include <errno.h>
#include <netinet/in.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/types.h>
#include <time.h>
#include <unistd.h>

#include "assets.h"

static volatile sig_atomic_t g_running = 1;
static int g_server_fd = -1;

static void handle_signal(int sig) {
    (void)sig;
    g_running = 0;
    if (g_server_fd >= 0) {
        close(g_server_fd);
        g_server_fd = -1;
    }
}

static int write_all(int fd, const void *buf, size_t len) {
    const unsigned char *p = (const unsigned char *)buf;
    while (len > 0) {
        ssize_t n = write(fd, p, len);
        if (n < 0) {
            if (errno == EINTR) continue;
            return -1;
        }
        p += (size_t)n;
        len -= (size_t)n;
    }
    return 0;
}

static const EmbeddedAsset *find_asset(const char *path) {
    for (size_t i = 0; i < EMBEDDED_ASSETS_COUNT; i++) {
        if (strcmp(EMBEDDED_ASSETS[i].path, path) == 0) {
            return &EMBEDDED_ASSETS[i];
        }
    }
    return NULL;
}

static void handle_client(int client_fd) {
    char req[4096];
    ssize_t n = read(client_fd, req, sizeof(req) - 1);
    if (n <= 0) return;
    req[n] = '\0';

    char method[16] = {0};
    char raw_path[512] = {0};
    if (sscanf(req, "%15s %511s", method, raw_path) != 2) return;

    // Query string'i temizle
    char *qmark = strchr(raw_path, '?');
    if (qmark) *qmark = '\0';

    int is_head = (strcmp(method, "HEAD") == 0);
    if (strcmp(method, "GET") != 0 && !is_head) {
        const char *resp = "HTTP/1.1 405 Method Not Allowed\r\nContent-Length: 0\r\nConnection: close\r\n\r\n";
        (void)write_all(client_fd, resp, strlen(resp));
        return;
    }

    const EmbeddedAsset *asset = find_asset(raw_path);
    if (!asset) {
        const char *body = "404 Not Found\n";
        char hdr[256];
        int hlen = snprintf(
            hdr, sizeof(hdr),
            "HTTP/1.1 404 Not Found\r\nContent-Type: text/plain; charset=utf-8\r\n"
            "Content-Length: %zu\r\nConnection: close\r\n\r\n",
            strlen(body)
        );
        if (hlen > 0) (void)write_all(client_fd, hdr, (size_t)hlen);
        if (!is_head) (void)write_all(client_fd, body, strlen(body));
        return;
    }

    char hdr[512];
    int hlen = snprintf(
        hdr, sizeof(hdr),
        "HTTP/1.1 200 OK\r\n"
        "Content-Type: %s\r\n"
        "Content-Length: %zu\r\n"
        "Cache-Control: no-cache\r\n"
        "Connection: close\r\n\r\n",
        asset->mime, asset->size
    );
    if (hlen > 0) (void)write_all(client_fd, hdr, (size_t)hlen);
    if (!is_head) (void)write_all(client_fd, asset->data, asset->size);
}

static void open_browser(const char *url) {
    pid_t pid = fork();
    if (pid == 0) {
        // Arka planda tarayiciyi ac, ciktiyi sustur
        if (!freopen("/dev/null", "w", stdout)) {}
        if (!freopen("/dev/null", "w", stderr)) {}
        struct timespec ts = {0, 300000000L};
        nanosleep(&ts, NULL);
        execlp("xdg-open", "xdg-open", url, (char *)NULL);
        _exit(0);
    }
}

int main(int argc, char **argv) {
    int start_port = 8080;
    int no_browser = 0;

    for (int i = 1; i < argc; i++) {
        if (strcmp(argv[i], "--no-browser") == 0) {
            no_browser = 1;
        } else {
            int p = atoi(argv[i]);
            if (p > 0 && p < 65536) start_port = p;
        }
    }

    signal(SIGPIPE, SIG_IGN);
    signal(SIGCHLD, SIG_IGN);

    struct sigaction sa;
    memset(&sa, 0, sizeof(sa));
    sa.sa_handler = handle_signal;
    sigaction(SIGINT, &sa, NULL);
    sigaction(SIGTERM, &sa, NULL);

    int bound_port = -1;
    for (int port = start_port; port < start_port + 50 && port < 65535; port++) {
        int fd = socket(AF_INET, SOCK_STREAM, 0);
        if (fd < 0) continue;

        int opt = 1;
        setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt));

        struct sockaddr_in addr;
        memset(&addr, 0, sizeof(addr));
        addr.sin_family = AF_INET;
        addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
        addr.sin_port = htons((uint16_t)port);

        if (bind(fd, (struct sockaddr *)&addr, sizeof(addr)) == 0 && listen(fd, 16) == 0) {
            g_server_fd = fd;
            bound_port = port;
            break;
        }
        close(fd);
    }

    if (g_server_fd < 0) {
        fprintf(stderr, "Hata: Bos yerel port bulunamadi.\n");
        return 1;
    }

    char url[64];
    snprintf(url, sizeof(url), "http://127.0.0.1:%d", bound_port);

    printf("============================================================\n");
    printf(" Analog Haberlesme Laboratuvari - Final Sinavi (80 Soru)\n");
    printf(" Adres : %s\n", url);
    printf(" Kapatmak icin: Ctrl + C\n");
    printf("============================================================\n");
    fflush(stdout);

    if (!no_browser) {
        open_browser(url);
    }

    while (g_running) {
        int client_fd = accept(g_server_fd, NULL, NULL);
        if (client_fd < 0) {
            if (!g_running) break;
            if (errno == EINTR) continue;
            break;
        }
        handle_client(client_fd);
        close(client_fd);
    }

    if (g_server_fd >= 0) close(g_server_fd);
    printf("\nSunucu kapatildi.\n");
    return 0;
}
