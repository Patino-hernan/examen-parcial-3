

export interface Brand {
  id: number
  name: string
  description: string
}


export interface BrandsResponse {
    data: Brand[]
    page: number
    limit: number
    count: number
}