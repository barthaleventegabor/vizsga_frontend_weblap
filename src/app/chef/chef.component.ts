import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../shared/api.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import flatpickr from 'flatpickr';
import { NameorcuisinePipe } from '../shared/pipes/nameorcuisine-pipe';

@Component({
  selector: 'app-chef',
  imports: [ReactiveFormsModule, NameorcuisinePipe],
  templateUrl: './chef.component.html',
  styleUrl: './chef.component.css',
})
export class ChefComponent {
  constructor(
    private apiService: ApiService,
    private builder: FormBuilder,
    private route: ActivatedRoute
  ) {}

  chefs :any
  searchTerm = ''
  reserveClicked = false;
  reserveForm :any
  errorMessage = ''
  reserveSuccess = false

  private readonly defaultReserveFormValue = {
    name: '',
    cuisine: '',
    dailyRate: '',
    baseFee: '',
    id: '',
    uid: 1,
    dateRange: '',
  };

  private formatReservationDate(date: string) {
    return `${date} 10:00:00`;
  }

  private extractErrorMessage(error: HttpErrorResponse) {
    const backendError = error.error;

    if (backendError?.message) {
      return backendError.message;
    }

    if (backendError?.errors) {
      const validationMessages = Object.values(backendError.errors)
        .flat()
        .join(' ');

      if (validationMessages) {
        return validationMessages;
      }
    }

    return 'A foglalas kuldese sikertelen.';
  }

  clearReserveFields() {
    this.reserveForm.reset(this.defaultReserveFormValue);
    this.reserveClicked = false;
    this.reserveSuccess = false;
    this.errorMessage = '';
  }



  ngOnInit() {
    this.getChefs();
    this.reserveForm = this.builder.group(this.defaultReserveFormValue)
    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm = params.get('search') ?? '';
    });
  }

  getChefs(){
    this.apiService.getChefs$().subscribe({
      next: (data) => {
        this.chefs = data;
      },
      error: (err) => {
        console.error(err);
      }
    })    
  }

  ngAfterViewInit() {
    flatpickr('#dateRange', {
      mode: 'range',
      dateFormat: 'Y-m-d',
      onChange: (selectedDates) => {
        const range = selectedDates
        .map((selectedDate) => flatpickr.formatDate(selectedDate, 'Y-m-d'))
        .join(' - ');
        this.reserveForm?.patchValue({ dateRange: range }, {emitEvent: false});
      }
    });
  }


  onClickReserve(chef: any) {
    this.reserveClicked = true;
    this.reserveSuccess = false;
    this.errorMessage = '';
    this.reserveForm.patchValue({
      name: chef.name,
      cuisine: chef.cuisine,
      dailyRate: chef.daily_rate,
      baseFee: chef.base_fee,
      id : chef.id,
      dateRange : this.reserveForm.value.dateRange
    })
  }

  addReserve(){
      const dates = this.reserveForm.value.dateRange as string;
      if (!dates || !dates.includes(' - ') || !this.reserveForm.value.id) {
        this.errorMessage = 'Valassz sefet es ket datumot a foglalashoz.';
        this.reserveClicked = true;
        this.reserveSuccess = false;
        return;
      }

      const [startDate, endDate] = dates.split(' - ');

      const payload = {
        uid : Number(this.reserveForm.value.uid),
        chefId : Number(this.reserveForm.value.id),
        startDate: this.formatReservationDate(startDate),
        endDate: this.formatReservationDate(endDate),
        dailyRate : Number(this.reserveForm.value.dailyRate),
        baseFee : Number(this.reserveForm.value.baseFee)
      }

      this.errorMessage = '';
      this.reserveSuccess = false;

      this.apiService.addReserve$(payload).subscribe({
        next: (data) => {
          this.reserveSuccess = true;
          this.errorMessage = '';
          this.reserveClicked = false;
          this.reserveForm.patchValue({ dateRange: '' });
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage = this.extractErrorMessage(err);
          this.reserveClicked = true;
          this.reserveSuccess = false;
        }
      })


  }
}


