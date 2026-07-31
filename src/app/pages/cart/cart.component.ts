import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { CartService } from '../../services/cart.service';
import { Product } from '../../interfaces';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']

})
export class CartComponent implements OnInit {
  cartItems: Product[] = [];
  itemToRemove: string | null = null;
  
  parseFloat = parseFloat;
  private cartService = inject(CartService);
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.cartService.cart$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (items) => this.cartItems = items || [],
      error: (err) => console.error('Cart stream error:', err)
    });
  }

  get total(): number {
    return (this.cartItems || []).reduce((acc, item) => {
      const priceNum = parseFloat(item?.price || '0') || 0;
      return acc + (priceNum * (item?.quantity || 1));
    }, 0);
  }

  updateQuantity(name: string, delta: number) {
    this.cartService.updateQuantity(name, delta);
  }

  confirmRemove(name: string) {
    this.itemToRemove = name;
  }

  cancelRemove() {
    this.itemToRemove = null;
  }

  doRemove() {
    if (this.itemToRemove) {
      this.cartService.removeFromCart(this.itemToRemove);
      this.itemToRemove = null;
    }
  }
}
