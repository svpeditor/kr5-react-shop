import {
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField
} from '@mui/material';

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  return (
    <Paper
      component="section"
      variant="outlined"
      aria-label="Управление каталогом"
      sx={{
        p: 2,
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' },
        gap: 2
      }}
    >
      <TextField
        id="catalog-search"
        label="Поиск курса"
        type="search"
        placeholder="Введите название курса"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <FormControl>
        <InputLabel id="category-filter-label">Категория</InputLabel>
        <Select
          labelId="category-filter-label"
          id="category-filter"
          label="Категория"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value="all">Все категории</MenuItem>
          <MenuItem value="beginner">Для новичков</MenuItem>
          <MenuItem value="skipper">Шкиперам</MenuItem>
          <MenuItem value="kids">Детям</MenuItem>
          <MenuItem value="regatta">Регаты</MenuItem>
        </Select>
      </FormControl>

      <FormControl>
        <InputLabel id="sort-select-label">Сортировка</InputLabel>
        <Select
          labelId="sort-select-label"
          id="sort-select"
          label="Сортировка"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А-Я</MenuItem>
        </Select>
      </FormControl>
    </Paper>
  );
}

export default CatalogControls;
