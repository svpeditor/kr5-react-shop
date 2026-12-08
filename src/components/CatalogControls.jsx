import {
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField
} from '@mui/material';
import { getCategoryList, getCategoryTitle, sortOptions } from '../utils/productUtils';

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
          {getCategoryList().map((category) => (
            <MenuItem key={category} value={category}>
              {getCategoryTitle(category)}
            </MenuItem>
          ))}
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
          {sortOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.title}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Paper>
  );
}

export default CatalogControls;
