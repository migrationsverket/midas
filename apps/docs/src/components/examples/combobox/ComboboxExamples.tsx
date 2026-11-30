import {
  ComboBox,
  ListBoxHeader,
  ListBoxItem,
  ListBoxSection,
  ListBoxLoadMoreItem,
  ListBoxEmptyState,
  Collection,
  Key,
} from '@midas-ds/components'
import React, { useState } from 'react'
import { useAsyncList } from 'react-stately'

export const ControlledExample = () => {
  const [selectedFruit, setSelectedFruit] = React.useState<Key | null>(null)

  return (
    <>
      <ComboBox
        label='Välj din favoritfrukt'
        description='Du kan bara välja en'
        value={selectedFruit}
        onChange={setSelectedFruit}
      >
        <ListBoxItem id='Lime'>Lime</ListBoxItem>
        <ListBoxItem id='Äpple'>Äpple</ListBoxItem>
        <ListBoxItem id='Banan'>Banan</ListBoxItem>
        <ListBoxItem id='Kiwi'>Kiwi</ListBoxItem>
        <ListBoxItem id='Apelsin'>Apelsin</ListBoxItem>
      </ComboBox>

      <pre style={{ marginTop: '1rem' }}>Vald frukt: {selectedFruit}</pre>
    </>
  )
}

export const SectionedExample = () => {
  return (
    <ComboBox
      label='Välj din favoritfrukt eller grönsak'
      description='Du kan bara välja en'
      defaultItems={[
        {
          name: 'Grönsaker',
          children: [
            { name: 'Morot', id: 2 },
            { name: 'Broccoli', id: 3 },
            { name: 'Spenat', id: 4 },
            { name: 'Potatis', id: 5 },
            { name: 'Tomat', id: 6 },
          ],
        },
        {
          name: 'Frukter',
          children: [
            { name: 'Äpple', id: 11 },
            { name: 'Banan', id: 12 },
            { name: 'Kiwi', id: 13 },
            { name: 'Fläder', id: 14 },
            { name: 'Nektarin', id: 15 },
          ],
        },
      ]}
    >
      {section => (
        <ListBoxSection id={section.name}>
          <ListBoxHeader>{section.name}</ListBoxHeader>
          <Collection items={section.children}>
            {item => <ListBoxItem id={item.id}>{item.name}</ListBoxItem>}
          </Collection>
        </ListBoxSection>
      )}
    </ComboBox>
  )
}

const countries = [
  { id: 'SE', name: 'Sverige' },
  { id: 'NO', name: 'Norge' },
  { id: 'DK', name: 'Danmark' },
  { id: 'FI', name: 'Finland' },
  { id: 'IS', name: 'Island' },
  { id: 'EE', name: 'Estland' },
  { id: 'DE', name: 'Tyskland' },
]

export const NameAndCodeExample = () => (
  <ComboBox
    label='Land'
    description='Sök på namn eller landskod'
    defaultItems={countries}
  >
    {country => (
      <ListBoxItem
        id={country.id}
      >{`${country.name} (${country.id})`}</ListBoxItem>
    )}
  </ComboBox>
)

type Product = { id: number; title: string }

export const AsyncExample = () => {
  const list = useAsyncList<Product>({
    async load({ signal, filterText = '' }) {
      const res = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(filterText)}&limit=10&select=title`,
        { signal },
      )
      const { products } = await res.json()

      return { items: products }
    },
  })

  return (
    <ComboBox
      label='Produkt'
      description='Sök på namn eller typ av produkt, t.ex. laptop'
      inputValue={list.filterText}
      onInputChange={list.setFilterText}
      defaultFilter={() => true}
      allowsEmptyCollection
      listBoxProps={{
        renderEmptyState: () =>
          list.isLoading ? null : (
            <ListBoxEmptyState>Inga träffar</ListBoxEmptyState>
          ),
      }}
    >
      <Collection items={list.items}>
        {product => <ListBoxItem id={product.id}>{product.title}</ListBoxItem>}
      </Collection>
      {list.isLoading && <ListBoxLoadMoreItem isLoading />}
    </ComboBox>
  )
}

export const ItemActionExample = () => {
  const [items, setItems] = useState([
    'Lime',
    'Äpple',
    'Banan',
    'Kiwi',
    'Apelsin',
  ])
  const [inputValue, setInputValue] = useState('')
  const selectedItem = items.includes(inputValue) ? inputValue : null

  const selectItem = (key: Key | null) => {
    if (key !== null) setInputValue(String(key))
  }

  const createItem = () => setItems(prev => [...prev, inputValue])

  return (
    <ComboBox
      label='Välj din favoritfrukt eller grönsak'
      description='Skapa en ny om den ej finns i listan'
      allowsEmptyCollection
      inputValue={inputValue}
      onInputChange={setInputValue}
      value={selectedItem}
      onChange={selectItem}
    >
      {inputValue.length > 0 && selectedItem === null && (
        <ListBoxItem onAction={createItem}>
          {`Skapa "${inputValue}"`}
        </ListBoxItem>
      )}
      {items.map(item => (
        <ListBoxItem
          key={item}
          id={item}
        >
          {item}
        </ListBoxItem>
      ))}
    </ComboBox>
  )
}
