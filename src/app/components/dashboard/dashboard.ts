import { Component } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TagModule, TableModule, CardModule, ButtonModule, CurrencyPipe],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  summaryCards = [
    { title: 'Total Orders', value: '1,234', subtitle: '+15% from last month', change: '', severity: 'info' },
    { title: 'Pending Orders', value: '150', subtitle: '+5% from last week', change: '', severity: 'warning' },
    { title: 'Delivered Orders', value: '1,050', subtitle: '+12% from last month', change: '', severity: 'success' },
    { title: 'Failed Orders', value: '34', subtitle: '+2% from last week', change: '', severity: 'danger' }
  ];

  recentOrders = [
    { id: 'ORD001', customer: 'Alice Johnson', date: '2023-10-26', amount: 250, status: 'Delivered' },
    { id: 'ORD002', customer: 'Bob Smith', date: '2023-10-25', amount: 120.5, status: 'Pending' },
    { id: 'ORD003', customer: 'Charlie Brown', date: '2023-10-24', amount: 50, status: 'Delivered' },
    { id: 'ORD004', customer: 'Diana Prince', date: '2023-10-23', amount: 75.25, status: 'Failed' },
    { id: 'ORD005', customer: 'Eve Adams', date: '2023-10-22', amount: 300, status: 'Delivered' }
  ];

  topProducts = [
    { name: 'Wireless Ergonomic Mouse', category: 'Electronics', stock: 150, price: 49.99 },
    { name: 'Noise-Cancelling Headphones', category: 'Electronics', stock: 75, price: 199.99 },
    { name: 'Organic Coffee Beans', category: 'Groceries', stock: 200, price: 18.5 },
    { name: 'Smart Home Security Camera', category: 'Smart Home', stock: 90, price: 129 },
    { name: 'Stainless Steel Water Bottle', category: 'Home Goods', stock: 300, price: 25 }
  ];

  getStatusSeverity(status: any): any {
    switch (status) {
      case 'Delivered':
        return 'success';
      case 'Pending':
        return 'warning';
      case 'Failed':
        return 'danger';
      default:
        return 'info';
    }
  }
}
