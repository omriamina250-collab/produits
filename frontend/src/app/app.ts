import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductService } from './product.service';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private service = inject(ProductService);

  products = signal<Product[]>([]);
  error = signal('');
  editingId: number | null = null;
  form: Product = { name: '', price: 0, quantity: 0 };

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.getAll().subscribe({
      next: (list) => {
        this.products.set(list);
        this.error.set('');
      },
      error: () => this.error.set('Impossible de contacter le backend.'),
    });
  }

  save(): void {
    if (!this.form.name.trim()) {
      return;
    }
    const request =
      this.editingId === null
        ? this.service.create(this.form)
        : this.service.update(this.editingId, this.form);

    request.subscribe({
      next: () => {
        this.reset();
        this.load();
      },
      error: () => this.error.set('Erreur lors de l\u2019enregistrement.'),
    });
  }

  edit(p: Product): void {
    this.editingId = p.id ?? null;
    this.form = { name: p.name, price: p.price, quantity: p.quantity };
  }

  remove(p: Product): void {
    if (p.id === undefined) {
      return;
    }
    this.service.delete(p.id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Erreur lors de la suppression.'),
    });
  }

  reset(): void {
    this.editingId = null;
    this.form = { name: '', price: 0, quantity: 0 };
  }
}
