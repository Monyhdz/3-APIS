import { Component, OnInit } from '@angular/core';
import { Geolocalizacion } from '../services/geolocalizacion';
import { Clima } from '../services/clima';
import { Harrypotter } from '../services/harrypotter';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-principal',
  templateUrl: 'principal.page.html',
  styleUrls: ['principal.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PrincipalPage implements OnInit {

  locationName: string = '';
  weather: { temp: number; time: string } | null = null;
  searchTerm: string = '';
  character: any = null;

  constructor(
    private geoService: Geolocalizacion,
    private climaService: Clima,
    private hpService: Harrypotter
  ) {}

  ngOnInit() {
    // 📍 Ubicación por IP
    this.geoService.getLocation().subscribe(loc => {
      this.locationName = `${loc.city}, ${loc.regionName}, ${loc.country}`;
      
      // 🌤 Clima
      this.climaService.getWeather(loc.lat, loc.lon).subscribe(data => {
        this.weather = {
          temp: data.hourly.temperature_2m[0],
          time: data.hourly.time[0]
        };
      });
    });
  }

  // 🧙‍♂️ Buscar personaje
  searchCharacter() {
    this.hpService.getCharacterByName(this.searchTerm).subscribe(data => {
      this.character = data.length > 0 ? data[0] : null;
    });
  }
}
