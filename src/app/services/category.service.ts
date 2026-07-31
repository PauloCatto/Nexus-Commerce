import { Injectable, inject } from '@angular/core';
import { Firestore, collection, getDocs } from '@angular/fire/firestore';
import { Observable, from, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Category } from '../interfaces';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private firestore = inject(Firestore);
  private categoriesCollection = collection(this.firestore, 'categories');

  getCategories$(): Observable<Category[]> {
    return from(getDocs(this.categoriesCollection)).pipe(
      map(snapshot =>
        snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category))
      ),
      catchError(err => {
        console.error('Failed to fetch categories:', err);
        return of([]);
      })
    );
  }
}
