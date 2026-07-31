import { Component, DestroyRef, OnInit, inject, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { BlogService } from '../../services/blog.service';
import { BlogPost } from '../../interfaces';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.scss']

})
export class PostDetailComponent implements OnInit {
  post: BlogPost | null = null;
  isLoading: boolean = true;

  private blogService = inject(BlogService);
  private cdr = inject(ChangeDetectorRef);
  private ngZone = inject(NgZone);
  private destroyRef = inject(DestroyRef);

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.params.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: async (params) => {
        const slug = params['id'];
        if (slug) {
          try {
            const post = await this.blogService.getPostBySlug(slug);
            this.ngZone.run(() => {
              this.post = post;
              this.isLoading = false;
              this.cdr.detectChanges();
            });
          } catch (err) {
            console.error(err);
            this.ngZone.run(() => {
              this.isLoading = false;
              this.cdr.detectChanges();
            });
          }
        }
      },
      error: (err) => console.error('Route params error in PostDetail:', err)
    });
  }
}
