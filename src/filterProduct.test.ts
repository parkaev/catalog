import { expect, test } from 'vitest'
import { filterProducts } from './filterProducts'

const watch = {
    id: 1,
    title: 'Смарт-часы X100',
    price: 7490,
    category: 'Гаджеты',
    image: '',
    description: '',
}
const lamp = { ...watch, id: 2, title: 'Лампа' }
const products = [watch, lamp]

test('Пустой запрос возвращает все товары', () => {
    expect(filterProducts(products, '   ')).toEqual(products)
})

test('Ищет по части названия без учёта регистра', () => {
    expect(filterProducts(products, ' ЧАСЫ ')).toEqual([watch])
    expect(filterProducts(products, 'смарт')).toEqual([watch])
})

test('Возвращает пустой список, если ничего не нашлось', () => {
    expect(filterProducts(products, 'ничего')).toEqual([])
})