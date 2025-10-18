import { Component, type OnInit } from "@angular/core"

interface Estudiante {
  codigo: string
  tipoDoc: string
  numeroDoc: string
  nombre: string
  grado: number
  grupo: string
  estado: string
}

@Component({
  selector: "app-admin-estudiantes",
  templateUrl: "./admin-estudiantes.component.html",
  styleUrls: [],
})
export class AdminEstudiantesComponent implements OnInit {
  estudiantes: Estudiante[] = [
    {
      codigo: "2024001",
      tipoDoc: "TI",
      numeroDoc: "1095678234",
      nombre: "Daniela Marcela Ospina Reyes",
      grado: 10,
      grupo: "A",
      estado: "En curso",
    },
    {
      codigo: "2024002",
      tipoDoc: "TI",
      numeroDoc: "1095789345",
      nombre: "Andrés Felipe Moreno Gutiérrez",
      grado: 10,
      grupo: "A",
      estado: "En curso",
    },
    {
      codigo: "2024003",
      tipoDoc: "TI",
      numeroDoc: "1095890456",
      nombre: "Camila Andrea Suárez Cardona",
      grado: 11,
      grupo: "B",
      estado: "En curso",
    },
    {
      codigo: "2024004",
      tipoDoc: "CC",
      numeroDoc: "1095901567",
      nombre: "Miguel Ángel Parra Velásquez",
      grado: 11,
      grupo: "A",
      estado: "En curso",
    },
    {
      codigo: "2024005",
      tipoDoc: "TI",
      numeroDoc: "1095012678",
      nombre: "Sofía Valentina Muñoz Ríos",
      grado: 9,
      grupo: "C",
      estado: "En curso",
    },
    {
      codigo: "2024006",
      tipoDoc: "TI",
      numeroDoc: "1095123789",
      nombre: "Santiago David Castillo Mejía",
      grado: 10,
      grupo: "B",
      estado: "Retirado",
    },
    {
      codigo: "2024007",
      tipoDoc: "TI",
      numeroDoc: "1095234890",
      nombre: "Mariana Isabel Rojas Salazar",
      grado: 9,
      grupo: "A",
      estado: "En curso",
    },
    {
      codigo: "2024008",
      tipoDoc: "CC",
      numeroDoc: "1095345901",
      nombre: "Nicolás Alejandro Vega Quintero",
      grado: 11,
      grupo: "C",
      estado: "En curso",
    },
    {
      codigo: "2024009",
      tipoDoc: "TI",
      numeroDoc: "1095456012",
      nombre: "Gabriela Fernanda Acosta Mendoza",
      grado: 10,
      grupo: "C",
      estado: "En curso",
    },
    {
      codigo: "2024010",
      tipoDoc: "TI",
      numeroDoc: "1095567123",
      nombre: "Julián Esteban Navarro Cruz",
      grado: 9,
      grupo: "B",
      estado: "En curso",
    },
  ]

  constructor() {}

  ngOnInit(): void {}
}
