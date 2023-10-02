import { APP_INITIALIZER } from '@angular/core';
import { enableProdMode, importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';
import { IonicStorageModule } from '@ionic/storage-angular';
import { Drivers } from '@ionic/storage';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { SQLiteService } from './app/services/sqlite.service';

import { defineCustomElements as jeepSqlite } from 'jeep-sqlite/loader';
import { DatabaseService } from './app/services/database.service';
import { ReceiptRepository } from './app/repositories /receipt.repository';
import { defineCustomElements as pwaElements } from '@ionic/pwa-elements/loader';
import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { ReceiptDefaultQueryRepository } from './app/repositories /receipt.default.query.repository';
import { InitializeAppService } from './app/services/initialize.app.service';
import { MigrationService } from './app/services/migrations.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { SettingRepository } from './app/repositories /setting.repository';
import { provideAnimations } from '@angular/platform-browser/animations';



if (environment.production) {
  enableProdMode();
}

export function initializeFactory(init: InitializeAppService) {
  return () => init.initializeApp();
}

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    DatabaseService,
    ReceiptRepository,
    SettingRepository,
    SQLiteService,
    ReceiptDefaultQueryRepository,
    InitializeAppService,
    DatePipe,
    CurrencyPipe,
    {
        provide: APP_INITIALIZER,
        useFactory: initializeFactory,
        deps: [InitializeAppService],
        multi: true
    },
    MigrationService,
    importProvidersFrom(IonicModule.forRoot({})),
    importProvidersFrom(IonicStorageModule.forRoot({
        name: '__expprodb',
        driverOrder: [Drivers.IndexedDB, Drivers.LocalStorage],
    })),
    provideRouter(routes),
    provideAnimations()
],
});
defineCustomElements(window);

pwaElements(window);
jeepSqlite(window);
window.addEventListener('DOMContentLoaded', async () => {
  const platform = Capacitor.getPlatform();
  const sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  try {
    if (platform === 'web') {
      console.log('in index.ts');
      const jeepEl = document.createElement('jeep-sqlite');
      document.body.appendChild(jeepEl);
      jeepEl.autoSave = true;
      await customElements.whenDefined('jeep-sqlite');
      console.log('in index.ts after customElements');
      await sqlite.initWebStore();
      console.log('after sqlite.initWebStore()');
    }
    // sqlite
    //   .checkConnectionsConsistency()
    //   .catch((e) => {
    //     // the plugin throws an error when closing connections. we can ignore
    //     // that since it is expected behaviour
    //     console.log(e);
    //     return {};
    //   });
    await sqlite.checkConnectionsConsistency();
  } catch (err) {
    console.log(`Error: ${err}`);
    throw new Error(`Error: ${err}`);
  }
});
