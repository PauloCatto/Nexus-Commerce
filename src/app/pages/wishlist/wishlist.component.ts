import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { CartService } from '../../services/cart.service';
import { Product } from '../../interfaces';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit {
  wishlistItems: Product[] = [];
  private cartService = inject(CartService);
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.cartService.wishlist$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (items) => this.wishlistItems = items || [],
      error: (err) => console.error('Wishlist stream error:', err)
    });
  }

  toggleFavorite(product: Product) {
    this.cartService.toggleWishlist(product);
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
