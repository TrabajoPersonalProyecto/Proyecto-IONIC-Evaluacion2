import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
// Se actualizaron los íconos para que coincidan con tu nuevo diseño de menús
import { homeOutline, personCircleOutline, chatbubblesOutline } from 'ionicons/icons';

/**
 * DOCUMENTACIÓN DEL ESTUDIANTE:
 * Para la arquitectura de esta aplicación, decidí implementar un patrón de navegación 
 * basado en pestañas (Tabs) en lugar del clásico Sidemenu. Utilizando el enrutador 
 * de Angular con Standalone Components, cada vista (Inicio, Perfil, Contacto) se carga 
 * de manera diferida (lazy loading). Esto no solo cumple con los 3 menús solicitados, 
 * sino que proporciona una experiencia de usuario más ágil y nativa, manteniendo 
 * la jerarquía de la información accesible con un solo toque desde la parte inferior de la pantalla.
 */
@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
})
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);

  constructor() {
    // Se registran los íconos específicos que se usarán en el HTML
    addIcons({ homeOutline, personCircleOutline, chatbubblesOutline });
  }
}