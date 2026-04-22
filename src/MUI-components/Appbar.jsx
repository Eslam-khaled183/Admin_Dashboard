import {
  alpha,
  Button,
  InputBase,
  styled,
  Toolbar,
  AppBar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      width: "40ch",
      "&:focus": {
        width: "45ch",
      },
    },
  },
}));

// @ts-ignore
const Appbar = ({ drawerWidth, setclose, user, setsearchQuery }) => {
  return (
    <AppBar
      sx={{
        width: {
          sm: `calc(100% - ${drawerWidth}px)`,
          ml: { xs: 0, sm: `${drawerWidth}px` },
        },
        ml: `${drawerWidth}px`,
      }}
      position="static"
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search…"
            inputProps={{ "aria-label": "search" }}
            onChange={(eo) => {
              setsearchQuery(eo.target.value);
            }}
          />
        </Search>
        {user.roll?.toLowerCase() === "admin" && (
          <Button
            onClick={() => {
              setclose(true);
            }}
            variant="contained"
            color="success"
          >
            + Add User
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Appbar;
