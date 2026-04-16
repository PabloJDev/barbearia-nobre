import { Servico } from '@/types'

export const servicos: Servico[] = [
 {
    id: 1,
    numero: '01',
    nome: 'Corte Clássico',
    descricao: 'Tesoura ou máquina, com acabamento impecável e lavagem inclusa.',
    preco: 45,
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=500&q=80',
},
{
   id: 2,
   numero: '02',
   nome: 'Barba Completa',
   descricao: 'Navalha, toalha quente e produtos premium.',
   preco: 35,
   image: 'https://images.unsplash.com/photo-1586297135537-94bc9ba060aa?w=500&q=80',
},
{
   id: 3,
   numero: '03',
   nome: 'Combo Nobre',
   descricao: 'Corte + Barba. A experiência definitiva.',
   preco: 75,
   image: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=500&q=80',
   destaque: true,
}
]

export const stats = [
  { numero: '30+', label: 'Anos de Exp.' },
  { numero: '5k+', label: 'Clientes' },
  { numero: '8',   label: 'Barbeiros' },
  { numero: '4.9', label: 'Avaliação' },
]