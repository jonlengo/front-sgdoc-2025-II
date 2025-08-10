import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { ProgressBarModule } from 'primeng/progressbar';
import { SliderModule } from 'primeng/slider';
import { Table, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-filter-field',
  standalone: true,
  imports: [TableModule, HttpClientModule, CommonModule, InputTextModule, TagModule,
      MultiSelectModule, ButtonModule, DropdownModule, FormsModule, SliderModule,
      ProgressBarModule],
  templateUrl: './filter-field.component.html',
  styleUrl: './filter-field.component.css'
})
export class FilterFieldComponent {
  //-----------------------------------------declaracoes------------------------------------------------------
searchValue:string='';
@Output() filterChange=new EventEmitter<string>();
@Output() clearRequested=new EventEmitter<void>();





  //-----------------------------------------funcoes------------------------------------------------------
  OnInputChange(event:Event):void{
    const value=(event.target as HTMLInputElement).value;
    console.log('Digitado no filho:', value); // Testar
    this.filterChange.emit(value);
    
  }

  
  clear(): void {
    this.searchValue = '';
    this.clearRequested.emit();
  }


}
