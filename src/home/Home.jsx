// @ts-nocheck
import { Delete, Person2 } from "@mui/icons-material";
import {
  Card,
  CardActionArea,
  CardContent,
  LinearProgress,
  Typography,
  Box,
  Avatar,
  IconButton,
  Alert,
  Snackbar,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { socket } from "../sockets/sockets";
import NotFoundPage from "../pages/notfoundpage";
import AddUserComponent from "../pages/AddUserComponent";

const Home = ({ close, setclose, searchQuery }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const getData = async () => {
    try {
      const response = await fetch("http://localhost:3100/mydata");
      const data = await response.json();

      const formatted = data.map((item) => ({
        id: item.id,
        NAME: item.fullName,
        EMAIL: item.email,
        ROLE: item.roll,
        status: item.active ? "Active" : "inActive",
        ACTION: "edit",
        AVATAR: item.avatar,
      }));

      setRows(formatted);
      setOpenSnackbar(true);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();

    socket.on("user-login", (id) => {
      console.log("Someone logged in:", id);
      setTimeout(() => {
        getData();
      }, 200);
    });

    socket.on("user-logout", (id) => {
      console.log("Someone logged out:", id);
      setTimeout(() => {
        getData();
      }, 200);
    });

    return () => {
      socket.off("user-login");
      socket.off("user-logout");
    };
  }, []);

  //filter rows to search
  const filteredRows = rows.filter(
    (row) =>
      row.NAME.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.EMAIL.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  //to get all user
  const totlaUserCount = rows.length;

  //to get #of Active users Only / admin user
  const totalActiveUsers = rows.filter(
    (item) => item.status === "Active",
  ).length;

  const adminCount = rows.filter(
    (item) => item.ROLE.toLowerCase() === "admin",
  ).length;
  //to calculate #of in progressValue to each card user active now
  const activeProgressValue = totlaUserCount
    ? Math.round((totalActiveUsers / totlaUserCount) * 100)
    : 0;
  const adminProgressValue = totlaUserCount
    ? Math.round((adminCount / totlaUserCount) * 100)
    : 0;

  const cardList = [
    {
      text: "Total Users",
      count: rows.length,
      typoText: "Total Registerd Users",
      progressValue: rows.length,
    },
    {
      text: "Active Users",
      count: totalActiveUsers,
      typoText: "Users Currently Online",
      progressValue: activeProgressValue,
    },
    {
      text: "Admins",
      count: adminCount,
      typoText: "Adminestrators",
      progressValue: adminProgressValue,
    },
  ];

  // Data Table Columns
  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    {
      field: "AVATAR",
      headerName: "Avatar",
      width: 100,
      renderCell: (params) => <Avatar src={params.value} alt="user avatar" />,
    },
    { field: "NAME", headerName: "NAME", width: 130 },
    { field: "ROLE", headerName: "ROLE", width: 130 },
    { field: "status", headerName: "STATUS", width: 90 },
  ];

  // if user admin add action column
  if (user && user.roll?.toLowerCase() === "admin") {
    columns.push({
      field: "ACTION",
      headerName: "ACTION",
      width: 738,
      renderCell: (params) =>
        params.value === "edit" ? (
          <IconButton
            onClick={() => {
              fetch(`http://localhost:3100/mydata/${params.id}`, {
                method: "DELETE",
              });
              setRows((prevRows) =>
                prevRows.filter((row) => row.id !== params.id),
              );

              socket.emit("delete-user");
            }}
          >
            <Delete sx={{ color: "red" }} />
          </IconButton>
        ) : null,
    });
  }
  if (!user) return <NotFoundPage />;

  return (
    <Box sx={{ marginLeft: "280px", p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 4 }}>
        {cardList.map((item, index) => (
          <Card key={index} sx={{ minWidth: "320px" }}>
            <CardActionArea>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Person2 sx={{ fontSize: "70px", mr: 2 }} />
                  <Box>
                    <Typography variant="h6">{item.text}</Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {item.count}
                    </Typography>
                  </Box>
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  {item.typoText}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={item.progressValue}
                />
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>

      {close && <AddUserComponent setclose={setclose} onUserAdded={getData} />}
      <Box sx={{ height: 400, width: "100%", bgcolor: "background.paper" }}>
        <DataGrid
          rows={filteredRows}
          loading={loading}
          // @ts-ignore
          columns={columns}
          sx={{
            "& .MuiDataGrid-columnHeader": {
              backgroundColor: "grey !important",
              color: "white !important",
            },
          }}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 5 },
            },
          }}
          pageSizeOptions={[5, 10]}
          checkboxSelection
        />
      </Box>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={1000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          ✅ Login Success!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Home;
