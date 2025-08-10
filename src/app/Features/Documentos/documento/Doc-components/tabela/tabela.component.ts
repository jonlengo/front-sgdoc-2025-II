import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Documento } from '../../../../UserModel/Document';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Table, TableModule } from 'primeng/table';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProgressBarModule } from 'primeng/progressbar';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { TagModule } from 'primeng/tag';
import { SliderModule } from 'primeng/slider';
import { DocumentoService } from '../../../../Services/Document_service/documento.service';
import { MenuItem } from 'primeng/api';
import { ContextMenu, ContextMenuModule } from 'primeng/contextmenu';
import { ToastModule } from 'primeng/toast';
import { Tag } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog'
import { CalendarModule } from 'primeng/calendar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';


@Component({
  selector: 'app-tabela',
  standalone: true,
  imports: [CommonModule,TableModule, HttpClientModule, InputTextModule, TagModule,
      MultiSelectModule, ButtonModule, DropdownModule, FormsModule, SliderModule,
    ProgressBarModule, ContextMenuModule, ToastModule, CommonModule, ReactiveFormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    
    
    TagModule, CalendarModule, DialogModule],
  templateUrl: './tabela.component.html',
  styleUrl: './tabela.component.css'
})
export class TabelaComponent implements OnInit {
  documentos!:Documento[]
  dataa_planejada!:string
  @Input() table!: Table;  // recebe a tabela como referência
  searchValue: string = '';
  observacoes:string='';
  @ViewChild('docTable') doctable!: Table;
  documentoSelecionado: any;
  accoesDocumentos: MenuItem[] = [];
  exibirModalEncaminhar: boolean = false;
  exibirConfirmacao: boolean = false;
  dadosActividade!:FormGroup


  

  constructor(private documentService:DocumentoService, private fb:FormBuilder){

  }
  ngOnInit(): void {
   
    this.documentService.getDocuments().subscribe(documentos =>{
      this.documentos=documentos
    })
    this.accoesDocumentos=[
      {
        label: 'Visualizar',
        icon: 'pi pi-eye',
        command: () => this.visualizar(this.documentoSelecionado),
      },
      {
        label: 'Editar',
        icon: 'pi pi-pencil',
        command: () => this.editar(this.documentoSelecionado),
      },
      {
        label: 'Encaminhar',
        icon: 'pi pi-send',
        //command: () => this.abrirModalEncaminhar(),
        command:()=>this.abrirPrimeiroDialogo(),
      },
      {
        label: 'Baixar',
        icon: 'pi pi-download',
        command: () => this.baixar(this.documentoSelecionado),
      },
      {
        label: 'Assinar',
        icon: 'pi pi-pencil',
        command: () => this.assinar(this.documentoSelecionado),
      },
      {
        label: 'Comentar',
        icon: 'pi pi-comments',
        command: () => this.comentar(this.documentoSelecionado),
      },
      {
        label: 'Arquivar',
        icon: 'pi pi-folder',
        command: () => this.arquivar(this.documentoSelecionado),
      },
    ];

    this.dadosActividade=this.fb.group({
      data_planejada: [new Date(), Validators.required],
      observacoes:['',Validators.required],
      responsavel:['',Validators.required]
    })  
  }

  visualizar(doc: any) {
    console.log('Visualizar', doc);
  }

  editar(doc: any) {
    console.log('Editar', doc);
  }

  encaminhar(doc: any) {
    console.log('Encaminhar', doc);
  }

  baixar(doc: any) {
    console.log('Baixar', doc);
  }

  assinar(doc: any) {
    console.log('Assinar', doc);
  }

  comentar(doc: any) {
    console.log('Comentar', doc);
  }

  arquivar(doc: any) {
    console.log('Arquivar', doc);
  }
  aoSelecionarLinha(event: any) {
    this.documentoSelecionado = event.data;
  }

  abrirModalEncaminhar() {
    this.exibirModalEncaminhar = true;
  }

  fecharModalEncaminhar() {
    this.exibirModalEncaminhar = false;
  }

  confirmarEncaminhamento() {
    console.log('Encaminhado para destino...');
    this.fecharModalEncaminhar();
  }

  abrirPrimeiroDialogo() {
    this.exibirModalEncaminhar = true;
  }

  concluirEncaminhamento() {
    this.exibirModalEncaminhar = false;
    this.exibirConfirmacao = true; // 👉 Abre o segundo após o primeiro
  }

  fecharConfirmacao() {
    this.exibirConfirmacao = false;
  }





  applyGlobalFilter(value: string): void {
    this.doctable.filterGlobal(value, 'contains');
  }

  clearGlobalFilter(): void {
    if(this.doctable){
      this.doctable.clear();

    }
   
  }

}
