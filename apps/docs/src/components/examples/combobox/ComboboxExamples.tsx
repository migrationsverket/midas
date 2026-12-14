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
import { countries } from './countries'

export const ControlledExample = () => {
  const [selectedCountry, setSelectedCountry] = React.useState<Key | null>(null)

  return (
    <>
      <ComboBox
        label='Medborgarskap'
        description='Välj det land du är medborgare i'
        value={selectedCountry}
        onChange={setSelectedCountry}
      >
        {countries.map(country => (
          <ListBoxItem
            key={country.id}
            id={country.id}
          >
            {country.name}
          </ListBoxItem>
        ))}
      </ComboBox>

      <pre style={{ marginTop: '1rem' }}>Valt land: {selectedCountry}</pre>
    </>
  )
}

export const ControlledMultipleExample = () => {
  const [selectedCountries, setSelectedCountries] = useState<Key[]>(['SE'])

  return (
    <>
      <ComboBox
        label='Medborgarskap'
        description='Välj alla länder du är medborgare i'
        selectionMode='multiple'
        value={selectedCountries}
        onChange={setSelectedCountries}
        defaultItems={countries}
      >
        {country => <ListBoxItem>{country.name}</ListBoxItem>}
      </ComboBox>

      <pre style={{ marginTop: '1rem' }}>
        Valda länder: {selectedCountries.join(', ')}
      </pre>
    </>
  )
}

export const SectionedExample = () => {
  return (
    <ComboBox
      label='Land'
      description='Länderna är grupperade efter världsdel'
      defaultItems={[
        {
          name: 'Europa',
          children: [
            { name: 'Frankrike', id: 'FR' },
            { name: 'Polen', id: 'PL' },
            { name: 'Sverige', id: 'SE' },
            { name: 'Tyskland', id: 'DE' },
            { name: 'Ukraina', id: 'UA' },
          ],
        },
        {
          name: 'Asien',
          children: [
            { name: 'Indien', id: 'IN' },
            { name: 'Japan', id: 'JP' },
            { name: 'Kina', id: 'CN' },
            { name: 'Vietnam', id: 'VN' },
          ],
        },
        {
          name: 'Afrika',
          children: [
            { name: 'Egypten', id: 'EG' },
            { name: 'Kenya', id: 'KE' },
            { name: 'Marocko', id: 'MA' },
            { name: 'Nigeria', id: 'NG' },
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
    'Ekonomi',
    'HR',
    'IT',
    'Juridik',
    'Kommunikation',
  ])
  const [inputValue, setInputValue] = useState('')
  const selectedItem = items.includes(inputValue) ? inputValue : null

  const selectItem = (key: Key | null) => {
    if (key !== null) setInputValue(String(key))
  }

  const createItem = () => setItems(prev => [...prev, inputValue])

  return (
    <ComboBox
      label='Kategori'
      description='Skapa en ny om den inte finns i listan'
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
