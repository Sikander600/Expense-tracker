import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

const Navbar = ({ mode, onToggleTheme }) => {
  return (
    <AppBar position="sticky" color="primary" elevation={4}>
      <Toolbar className="px-3 px-md-4">
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
          Expense Tracker Dashboard
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
            {mode === 'light' ? 'Light' : 'Dark'} mode
          </Typography>
          <Tooltip title="Toggle light/dark mode">
            <IconButton color="inherit" onClick={onToggleTheme}>
              {mode === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

