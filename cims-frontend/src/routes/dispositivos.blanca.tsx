import { createFileRoute } from '@tanstack/react-router'
import { DispositivosView } from './dispositivos.index'

export const Route = createFileRoute('/dispositivos/blanca')({
  component: ListaBlancaPage,
})

export default function ListaBlancaPage() {
  return (
    <DispositivosView
      pageId="lista-blanca"
      section="Operaciones"
      title="Lista blanca"
      initialLista="blanca"
    />
  )
}
