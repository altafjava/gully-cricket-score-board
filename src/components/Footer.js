import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

const Footer = () => {
  return (
    <Box component="footer" sx={{ textAlign: "center", px: 2, py: 3, mt: 4 }}>
      <Typography variant="body2" color="text.secondary">
        Need a Score Board for your gully cricket matches? Try
        <Link href="https://gully-cricket.com/app" target="_blank">
          gully-cricket.com
        </Link>
        , a free offline scorer that keeps matches on your device.
      </Typography>
    </Box>
  );
};

export default Footer;
