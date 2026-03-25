import { createFileRoute } from '@tanstack/react-router'
import { DispositivosView } from './dispositivos.index'

export const Route = createFileRoute('/dispositivos/gris')({
  component: ListaGrisPage,
})

export default function ListaGrisPage() {
  return (
    <DispositivosView
      pageId="lista-gris"
      section="Operaciones"
      title="Lista gris"
      initialLista="gris"
    />
  )
}
