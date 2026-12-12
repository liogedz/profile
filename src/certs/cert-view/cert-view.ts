import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { certificates } from '../../shared/certificates';
import { NavBar } from '../../shared/nav-bar/nav-bar';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  imports: [NavBar],
  selector: 'app-cert-view',
  styleUrl: './cert-view.css',
  templateUrl: './cert-view.html',
})
export class CertView {
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);

  pdfUrl = computed<SafeResourceUrl | null>(() => {
    const cert = this.certificate();

    return cert ? this.sanitizer.bypassSecurityTrustResourceUrl(cert.pdf) : null;
  });

  private id = toSignal(this.route.paramMap.pipe(map((params) => params.get('id'))), {
    initialValue: this.route.snapshot.paramMap.get('id'),
  });

  certificate = computed(() => certificates.find((cert) => cert.id === this.id()));

  canEmbed = signal(navigator.pdfViewerEnabled ?? false);
}
