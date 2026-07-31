import { Component, OnInit, inject, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { BlogService } from '../../services/blog.service';
import { BlogPost } from '../../interfaces';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']

})
export class BlogComponent implements OnInit {
  posts: BlogPost[] = [];
  isLoading: boolean = true;

  private blogService = inject(BlogService);
  private cdr = inject(ChangeDetectorRef);
  private ngZone = inject(NgZone);

  async ngOnInit(): Promise<void> {
    try {
      const posts = await this.blogService.getPosts();
      this.ngZone.run(() => {
        this.posts = posts || [];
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
}
