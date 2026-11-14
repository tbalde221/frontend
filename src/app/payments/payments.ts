import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-payments',
  standalone: false,
  styleUrl: './payments.css',
  templateUrl: './payments.html',
})
export class Payments implements OnInit, AfterViewInit {
  public dataSource = new MatTableDataSource<any>([]);
  public displayedColumns = ['id', 'date', 'amount', 'type', 'status', 'firstName'];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:8081/payments').subscribe({
      next: (payments) => {
        console.log('Nombre de paiements :', payments.length);
        this.dataSource.data = payments;
      },
      error: (err) => console.error(err),
    });
  }
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }
}
