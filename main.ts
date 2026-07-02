import { platformBrowser }    from '@angular/platform-browser';
import { enableProdMode } from '@angular/core';

import { AppModuleNgFactory } from './aot/app.module.ngfactory';

enableProdMode();

pendo.initialize({
  visitor: {
    id: ''
  }
});

platformBrowser().bootstrapModuleFactory(AppModuleNgFactory);
