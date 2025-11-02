import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import contactStore from "../store/ContactStore";
import CloseIcon from "@mui/icons-material/Close";
import CallIcon from "@mui/icons-material/Call";
import PersonIcon from "@mui/icons-material/Person";

const ContactList = () => {
  const { list, removeList, searchInput, searchList, searchRemove, sortList } =
    contactStore();
  const [search, setSearch] = useState("");
  const [changeList, setChangeList] = useState(true);
  const [selectVal, setSelectVal] = useState("");

  return (
    <div>
      <h1 className="list-title">연락처 목록</h1>
      <div className="search-box">
        <TextField
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          id="search-list"
          name="search"
          label="찾으시는 이름을 입력해주세요."
          variant="outlined"
        />
        <Button
          variant="outlined"
          onClick={() => {
            searchInput(search), setChangeList(false);
          }}
        >
          찾기
        </Button>
        <Button variant="outlined" onClick={() => setChangeList(true)}>
          목록
        </Button>
      </div>
      <div className="select-field">
        <select name="" id="" onChange={(e) => setSelectVal(e.target.value)}>
          <option value="오래된순">오래된순</option>
          <option value="최신순">최신순</option>
          <option value="가나다순">가나다순</option>
        </select>
        <Button variant="outlined" onClick={() => sortList(selectVal)}>
          정렬
        </Button>
      </div>

      <ul className="list-ul">
        {changeList ? (
          list.map((el) => (
            <li className="list-li" key={el.id}>
              <div>
                <p>
                  <PersonIcon />
                  {el.name}
                </p>
                <p>
                  <CallIcon />
                  {el.num}
                </p>
                <p>
                  <CalendarMonthIcon />
                  {el.date}
                </p>
              </div>
              <CloseIcon
                className="close-icon"
                onClick={() => removeList(el)}
              />
            </li>
          ))
        ) : searchList.length > 0 ? (
          searchList.map((el) => (
            <li className="list-li" key={el.id}>
              <div>
                <p>
                  <PersonIcon />
                  {el.name}
                </p>
                <p>
                  <CallIcon />
                  {el.num}
                </p>
                <p>
                  <CalendarMonthIcon />
                  {el.date}
                </p>
              </div>
              <CloseIcon
                className="close-icon"
                onClick={() => {
                  removeList(el), searchRemove(el);
                }}
              />
            </li>
          ))
        ) : (
          <p>해당 이름의 연락처를 찾을 수 없습니다.</p>
        )}
      </ul>
    </div>
  );
};

export default ContactList;
