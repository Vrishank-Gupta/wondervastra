self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [
      {
        "source": "/index.md",
        "destination": "/md/index"
      },
      {
        "source": "/shop.md",
        "destination": "/md/shop"
      },
      {
        "source": "/:kind(p|c|brands)/:slug([^/]+)\\.md",
        "destination": "/md/:kind/:slug"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "accept",
            "value": ".*text/markdown.*"
          }
        ],
        "source": "/",
        "destination": "/md/index"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "accept",
            "value": ".*text/markdown.*"
          }
        ],
        "source": "/shop",
        "destination": "/md/shop"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "accept",
            "value": ".*text/markdown.*"
          }
        ],
        "source": "/:kind(p|c|brands)/:slug",
        "destination": "/md/:kind/:slug"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()