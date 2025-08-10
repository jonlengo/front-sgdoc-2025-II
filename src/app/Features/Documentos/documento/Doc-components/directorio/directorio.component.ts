import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CdkTreeModule, NestedTreeControl } from '@angular/cdk/tree';
import { MatTreeModule, MatTreeNestedDataSource } from '@angular/material/tree';
import { MatButtonModule } from '@angular/material/button';
import { DirectorioService } from '../../../../Services/Directorio_service/directorio.service';
import { NodeService } from '../../../../Services/node.service';
import { MessageService, TreeDragDropService, TreeNode } from 'primeng/api';
import { TreeModule } from 'primeng/tree';
import { ToastModule } from 'primeng/toast';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-directorio',
  standalone: true,
  imports: [MatTreeModule,
    MatIconModule,
    MatButtonModule,
    CdkTreeModule, TreeModule, 
    ToastModule, CommonModule],
  templateUrl: './directorio.component.html',
  styleUrl: './directorio.component.css',
  providers: [TreeDragDropService, MessageService]
})
export class DirectorioComponent implements OnInit{
  [x: string]: any;
  files!: TreeNode[];
  selectedFile!: TreeNode;
  treeControl = new NestedTreeControl<FolderNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<FolderNode>();


  constructor(private directorioServicce: DirectorioService, private messageService: MessageService) {
    this.dataSource.data = this.FOLDER_DATA;
  }
  ngOnInit(): void {
    this.directorioServicce.getFiles().then((data) => {
      this.files = data;
      this.files.forEach(this.setIconsRecursively);
    });
      
  }
  olamundo(){
    console.log("ola mundo")
  }
  setIconsRecursively = (node: TreeNode) => {
    if (node.children && node.children.length > 0) {
      node.expandedIcon = 'assets/tree_icon/folder1.png';
      node.collapsedIcon = 'assets/tree_icon/folder.png';
      node.children.forEach(this.setIconsRecursively);
    } else {
      node.icon = 'pi pi-file';
    }
  }
  nodeExpand(event: any) {
    this.messageService.add({ severity: 'success', summary: 'Node Expanded', detail: event.node.label });
  }

  nodeCollapse(event: any) {
    this.messageService.add({ severity: 'warn', summary: 'Node Collapsed', detail: event.node.label });
  }

  nodeSelect(event: any) {
    this.messageService.add({ severity: 'info', summary: 'Node Selected', detail: event.node.label });
  }

  nodeUnselect(event: any) {
    this.messageService.add({ severity: 'info', summary: 'Node Unselected', detail: event.node.label });
  }

  hasChild = (_: number, node: FolderNode) =>
    !!node.children && node.children.length > 0;
  folderWithoutChild = (_: number, node: FolderNode) =>
    node.type === 'folder' && (!node.children || node.children.length === 0);



  FOLDER_DATA: FolderNode[] = [
    {
      name: 'Todos',
      type: 'folder',
      children: [
        {
          name: '01 - Empresas',
          type: 'folder',
          children: [
            { name: 'Relatório anual', type: 'file' },
            { name: 'Protocolos de Acordo', type: 'file' },
            { name: 'Comandos de Encerramento', type: 'file' },
          ],
        },
        {
          name: '02 - Ministérios', type: 'folder', children: [
            { name: 'Relatório anual', type: 'folder' },
            { name: 'Protocolos de Acordo', type: 'file' },
            { name: 'Comandos de Encerramento', type: 'file' },
          ],
        },
        { name: '03 - ONGs', type: 'folder' },
        { name: '03 - Gabinete da Embaixada', type: 'folder' },
      ],
    },
  ];

}



interface FolderNode {
  name: string;
  type: 'folder' | 'file';
  children?: FolderNode[];
}
