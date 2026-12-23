import { viewChild, ElementRef, afterNextRender, inject, Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as L from 'leaflet';

@Component({
  imports: [],
  selector: 'app-map',
  styleUrl: './map.scss',
  templateUrl: './map.html',
})
export class MapView {
  private http = inject(HttpClient);
  mapEl = viewChild.required<ElementRef<HTMLDivElement>>('map');

  constructor() {
      afterNextRender(() => {
        const el = this.mapEl().nativeElement;

        const map = L.map(el, { preferCanvas: true }).setView([51.045, -114.06], 12);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        this.http.get<GeoJSON.FeatureCollection>('signals.geojson').subscribe(data => {
          L.geoJSON(data, {
            pointToLayer: (_f, latlng) => L.circleMarker(latlng, { radius: 4 })
          }).addTo(map);
        });
      });
  }
}
