import { Component, ElementRef, HostListener, ViewChild, OnInit, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.css']
})
export class BannerComponent implements OnInit, AfterViewInit {
  globeText: string = 'We Design';
  globeText1: string = 'Dream';

  private intervalId: any;
  private isCollapsing = false;

  @ViewChild('scene', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private dots: Dot[] = [];
  private width = 0;
  private height = 0;
  private rotation = 0;
  private readonly DOTS_AMOUNT = 1500;
  private readonly DOT_RADIUS = 4;
  private GLOBE_RADIUS = 0;
  private GLOBE_CENTER_Z = 0;
  private PROJECTION_CENTER_X = 0;
  private PROJECTION_CENTER_Y = 0;
  private FIELD_OF_VIEW = 0;
  private resizeTimeout: any;

  firstLineText: string = 'Dream';
  private textOptions: string[] = ['Dream', 'Idea', 'Project'];

  ngOnInit(): void {
    this.startTextChange();
    this.width = this.canvasRef.nativeElement.clientWidth;
    this.height = this.canvasRef.nativeElement.clientHeight;
    this.GLOBE_RADIUS = this.width * 0.7;
    this.GLOBE_CENTER_Z = -this.GLOBE_RADIUS;
    this.PROJECTION_CENTER_X = this.width / 2;
    this.PROJECTION_CENTER_Y = this.height / 2;
    this.FIELD_OF_VIEW = this.width * 0.8;
    this.startTextChange1();
  }

  ngAfterViewInit(): void {
    this.ctx = this.canvasRef.nativeElement.getContext('2d') as CanvasRenderingContext2D;
    if (window.devicePixelRatio > 1) {
      this.canvasRef.nativeElement.width = this.width * 2;
      this.canvasRef.nativeElement.height = this.height * 2;
      this.ctx.scale(2, 2);
    }
    this.createDots();
    requestAnimationFrame((a) => this.render(a));

    // Start toggling glow effect every second
    setInterval(() => this.toggleDotsGlow(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private startTextChange1(): void {
    const textChanges = [
      { globeText1: 'Dream' },
      { globeText1: 'Idea' },
      { globeText1: 'Project' }
    ];

    let index = 0;

    this.intervalId = setInterval(() => {
      this.globeText1 = textChanges[index].globeText1;
      index = (index + 1) % textChanges.length;
    }, 3000);
  }

  @HostListener('window:resize')
  onResize() {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => this.afterResize(), 500);
  }

  private afterResize(): void {
    this.width = this.canvasRef.nativeElement.offsetWidth;
    this.height = this.canvasRef.nativeElement.offsetHeight;
    if (window.devicePixelRatio > 1) {
      this.canvasRef.nativeElement.width = this.width * 2;
      this.canvasRef.nativeElement.height = this.height * 2;
      this.ctx.scale(2, 2);
    } else {
      this.canvasRef.nativeElement.width = this.width;
      this.canvasRef.nativeElement.height = this.height;
    }
    this.GLOBE_RADIUS = this.width * 0.7;
    this.GLOBE_CENTER_Z = -this.GLOBE_RADIUS;
    this.PROJECTION_CENTER_X = this.width / 2;
    this.PROJECTION_CENTER_Y = this.height / 2;
    this.FIELD_OF_VIEW = this.width * 0.8;
    this.createDots();
  }

  private startTextChange(): void {
    setInterval(() => {
      const randomIndex = Math.floor(Math.random() * this.textOptions.length);
      this.firstLineText = this.textOptions[randomIndex];
    }, 3000);
  }

  private createDots(): void {
    this.dots = [];
    for (let i = 0; i < this.DOTS_AMOUNT; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      const x = this.GLOBE_RADIUS * Math.sin(phi) * Math.cos(theta);
      const y = this.GLOBE_RADIUS * Math.sin(phi) * Math.sin(theta);
      const z = (this.GLOBE_RADIUS * Math.cos(phi)) + this.GLOBE_CENTER_Z;
      this.dots.push(new Dot(x, y, z));
    }
  }

  private render(a: number): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
    if (!this.isCollapsing) {
      this.rotation = a * 0.0004;
    }

    const sineRotation = Math.sin(this.rotation);
    const cosineRotation = Math.cos(this.rotation);

    this.dots.forEach(dot =>
      dot.draw(
        this.ctx,
        sineRotation,
        cosineRotation,
        this.PROJECTION_CENTER_X,
        this.PROJECTION_CENTER_Y,
        this.FIELD_OF_VIEW,
        this.DOT_RADIUS,
        this.GLOBE_CENTER_Z,
        this.isCollapsing
      )
    );

    requestAnimationFrame((a) => this.render(a));
  }

  private toggleDotsGlow(): void {
    this.dots.forEach(dot => dot.toggleGlow());
  }

  triggerCollapse(): void {
    this.isCollapsing = true;
    this.rotation = 0; // Stop rotation
    this.dots.forEach(dot => dot.startFalling());
  }
}

class Dot {
  private xProject = 0;
  private yProject = 0;
  private sizeProjection = 0;
  private color: string;
  private opacity: number;
  private glow: boolean = false;
  private isFalling = false;
  private fallSpeed = 5 + Math.random() * 5; // Random fall speed

  constructor(private x: number, private y: number, private z: number) {
    this.color = Math.random() > 0.5 ? 'rgb(6,226,136)' : 'rgb(39, 214, 141)';
    this.opacity = Math.random() * 0.7 + 0.3;
  }

  project(
    sin: number,
    cos: number,
    centerX: number,
    centerY: number,
    fov: number,
    centerZ: number
  ) {
    const rotX = cos * this.x + sin * (this.z - centerZ);
    const rotZ = -sin * this.x + cos * (this.z - centerZ) + centerZ;
    this.sizeProjection = fov / (fov - rotZ);
    this.xProject = rotX * this.sizeProjection + centerX;
    this.yProject = this.y * this.sizeProjection + centerY;
  }

  toggleGlow() {
    this.glow = !this.glow;
  }

  startFalling() {
    this.isFalling = true;
  }

  draw(
    ctx: CanvasRenderingContext2D,
    sin: number,
    cos: number,
    centerX: number,
    centerY: number,
    fov: number,
    dotRadius: number,
    centerZ: number,
    isCollapsing: boolean
  ) {
    if (isCollapsing) {
      this.y += this.fallSpeed; // Move downwards faster
    }

    this.project(sin, cos, centerX, centerY, fov, centerZ);
    const radius = dotRadius * this.sizeProjection;

    if (this.glow) {
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 15;
    } else {
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
    }

    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;

    ctx.beginPath();
    ctx.arc(this.xProject, this.yProject, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;
  }
}
