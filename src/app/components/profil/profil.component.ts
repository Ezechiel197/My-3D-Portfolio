import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Language, LanguageService } from '../../language.service';
import { SceneControlService } from '../../scene-control.service';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent implements OnInit, OnDestroy {
  
  currentLanguage: Language = 'de';
  private langSub!: Subscription;

  profileData = {
    de: {
      title: 'Profil',
      greeting: 'Hallo! Ich bin Ezechiel Tonkeme.',
      bio: `Ich befinde mich in der Abschlussphase meines Masterstudiums in Elektrotechnik 
      mit der Vertiefung Robotik und Automation. Mein technischer Schwerpunkt liegt auf der 
      Entwicklung eingebetteter Systeme und Hardware, der Regelungstechnik sowie der industriellen 
      Automatisierung. Ergänzend bringe ich fundierte Kenntnisse in Deep Learning, dem Training von 
      KI-Modellen und deren Deployment auf Mikrocontrollern mit. Ich verfüge über umfassende 
      praktische Erfahrung in der Programmierung mit C/C++, Python und MATLAB/Simulink sowie in 
      der Mikrocontrollerprogrammierung und der Entwicklung von Echtzeitsystemen unter Verwendung 
      von Feldbussystemen wie EtherCAT, PROFINET und Modbus. Darüber hinaus besitze ich solide 
      Kenntnisse in der Schaltungssimulation mit LTSpice und PLECS sowie in der 3D-CAD-Konstruktion 
      und Simulation mit AutoCAD, SolidWorks und ADAMS. Neben der Arbeit mit ABB-Industrierobotern 
      und Projekten in der Signalverarbeitung und Datenkompression konnte ich meine Teamfähigkeit 
      als Werkstudent bei Bosch sowie als Nachhilfedozent für technische Fächer unter Beweis 
      stellen.`,
      highlights: [
        { icon: '💻', text: 'Fundierte Kenntnisse in <strong>C/C++</strong>, <strong>Python</strong>,<strong>SPS-Programmierung</strong>, <strong>Python</strong> und <strong>Enbedded System</strong> für robuste Softwarelösungen.' },
        { icon: '🔧', text: 'Erfahrung mit <strong>Git</strong>, <strong>Docker</strong> und agilen Methoden für eine effiziente Entwicklung.' },
        { icon: '🔌', text: 'Kenntnisse in <strong>IoT</strong>,UART,I²C, SPI und Sensorintegration für IoT-Anwendungen.' },
        { icon: '🌍', text: 'Teamfähig und motiviert, in einem <strong>internationalen Umfeld</strong> zu wachsen.' }
      ]
    },
    en: {
      title: 'Profile',
      greeting: "Hello! I'm Ezechiel Tonkeme.",
      bio: ` I am in the final phase of my Master's degree in Electrical Engineering specializing 
      in Robotics and Automation. My technical focus lies in embedded systems and hardware 
      development, control engineering, and industrial automation. In addition, I bring solid 
      expertise in deep learning, training AI models, and deploying them on microcontrollers. 
      I have extensive practical experience in programming with C/C++, Python, and MATLAB/Simulink, 
      as well as in microcontroller programming and developing real-time systems using fieldbus 
      systems such as EtherCAT, PROFINET, and Modbus. Furthermore, I have sound knowledge of 
      circuit simulation with LTSpice and PLECS, as well as 3D CAD design and simulation with 
      AutoCAD, SolidWorks, and ADAMS. Alongside working with ABB industrial robots and completing 
      projects in signal processing and data compression, I have demonstrated my teamwork skills 
      as a working student at Bosch and as a tutor for technical subjects.`,
      highlights: [
        { icon: '💻', text: 'Profound knowledge in <strong>C/C++</strong>, <strong>Python</strong>,<strong>SPS-Programmierung</strong>, <strong>Python</strong> and <strong>Enbedded System</strong> for robust software solutions.' },
        { icon: '🔧', text: 'Experience with <strong>Git</strong>, <strong>Docker</strong>, and agile methodologies for efficient development.' },
        { icon: '🔌', text: 'Knowledge in <strong>IoT</strong>, UART, I²C, SPI, and sensor integration .' },
        { icon: '🌍', text: 'A team player, motivated to grow in an <strong>international environment</strong>.' }
      ]
    }
  };

  constructor(public languageService: LanguageService, private sceneControlService: SceneControlService) {}

  ngOnInit(): void {
    this.langSub = this.languageService.language$.subscribe(lang => {
      this.currentLanguage = lang;
    });
  }

  ngOnDestroy(): void {
    if (this.langSub) {
      this.langSub.unsubscribe();
    }
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  goBack(): void {
    this.sceneControlService.requestCameraReset();
  }
}
