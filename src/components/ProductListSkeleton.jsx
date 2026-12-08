import { Box, Card, CardContent, Skeleton } from '@mui/material';

function ProductListSkeleton({ count = 6 }) {
  return (
    <Box
      aria-label="Загрузка курсов"
      aria-busy="true"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: 3
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} variant="outlined">
          <Skeleton variant="rectangular" sx={{ aspectRatio: '4 / 3', height: 'auto' }} />
          <CardContent>
            <Skeleton width="40%" />
            <Skeleton variant="text" sx={{ fontSize: '1.25rem' }} />
            <Skeleton />
            <Skeleton width="80%" />
            <Skeleton width="30%" />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default ProductListSkeleton;
