import { Button } from "@mui/material";

const CustomIconButton = ({Icon, text}) => {
    return (
        <Button
                startIcon={<Icon/>}
                sx={{
                  backgroundColor: "transparrent",
                  fontSize: "12px",
                  color: "#171717",
                  border: "1px solid #E5E7EB",
                  width: "100%",
                  borderRadius: "10px",
                }}
              >
                {text}
              </Button>
    );
};

export default CustomIconButton;