import { Box, TextField, Button } from "@mui/material";
import { useState } from "react";
import React from "react";
import contactStore from "../store/ContactStore";

const ContactForm = () => {
  const { addList } = contactStore();
  const [form, setForm] = useState({
    name: "",
    num: "",
  });
  const formChange = (e) => {
    setForm((form) => ({ ...form, [e.target.name]: e.target.value }));
  };
  const submitForm = () => {
    if (!form.name.trim() || !form.num.trim()) {
      alert("빈칸 없이 입력해주세요");
      return;
    }
    addList(form);
  };

  return (
    <div>
      <h1 className="form-title">연락처 입력</h1>
      <Box
        className="form-box"
        display={"flex"}
        flexDirection={"column"}
        gap={2}
      >
        <TextField
          id="name"
          name="name"
          label="이름"
          variant="outlined"
          value={form.name}
          onChange={formChange}
        />
        <TextField
          id="phone-num"
          name="num"
          label="전화번호"
          variant="outlined"
          value={form.num}
          onChange={formChange}
        />
        <Button variant="contained" onClick={submitForm}>
          추가
        </Button>
      </Box>
    </div>
  );
};

export default ContactForm;
