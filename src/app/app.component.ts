import { CUSTOM_ELEMENTS_SCHEMA, Component, EnvironmentInjector, inject } from '@angular/core';
import { IonicModule, Platform } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { IonicStorageModule } from '@ionic/storage-angular';
import { SQLiteService } from './service/sqlite.service';
import { DatabaseService } from './service/database.service';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [IonicModule, CommonModule, IonicStorageModule],
})
export class AppComponent {
  public isWeb: boolean = false;
  public environmentInjector = inject(EnvironmentInjector);
  private initPlugin: boolean = false;
  constructor(
    private _sqlite: SQLiteService,
    private platform: Platform,
    private databaseService: DatabaseService
  ) {
    this.initializeApp();
  }
  initializeApp() {
    this.platform.ready().then(async () => {
      this._sqlite.initializePlugin().then(async (ret) => {
        this.initPlugin = ret;
        if( this._sqlite.platform === "web") {
          this.isWeb = true;
          await customElements.whenDefined('jeep-sqlite');
          const jeepSqliteEl = document.querySelector('jeep-sqlite');
          if(jeepSqliteEl != null) {
            await this._sqlite.initWebStore();
            console.log(`>>>> isStoreOpen ${await jeepSqliteEl.isStoreOpen()}`);
          } else {
            console.log('>>>> jeepSqliteEl is null');
          }
        }

        console.log(`>>>> in App  this.initPlugin ${this.initPlugin}`);
        // await this.databaseService.init();
      });
    });
  }
}
