
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/crud-usuarios-angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/crud-usuarios-angular"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5022, hash: '9bc32454271c481ea6908c223493bc352ffa1dad9ea96fb1347215841a7c08e2', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 999, hash: 'f8126c14130d99fd684a8c3a324cd0a02530c0f14f0d7cfb4a3c3d2d72569d39', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 17959, hash: '95be4f90b16ed4331f89b729b5f3ecc17b8afa4b0143adf532207187f24a4530', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-JG7EAGFK.css': {size: 230853, hash: 'YlmivfEfBiI', text: () => import('./assets-chunks/styles-JG7EAGFK_css.mjs').then(m => m.default)}
  },
};
