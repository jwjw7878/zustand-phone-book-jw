import { create } from "zustand";

const contactStore = create((set) => ({
  // 초기 state
  list: [],
  searchList: [],

  // 추가 , 삭제 기능
  addList: (value) =>
    set((state) => ({
      list: [
        ...state.list,
        { id: Date.now(), date: new Date().toLocaleString(), ...value },
      ],
    })),
  removeList: (value) =>
    set((state) => ({
      list: state.list.filter((li) => li.id !== value.id),
    })),
  // 검색 기능
  searchInput: (value) =>
    set((state) => ({
      searchList: state.list.filter((li) => li.name.includes(value)),
    })),
  searchRemove: (value) =>
    set((state) => ({
      searchList: state.searchList.filter((li) => li.id !== value.id),
    })),
  // 정렬 기능
  sortList: (value) => {
    if (value === "가나다순") {
      return set((state) => ({
        list: [...state.list].sort((a, b) =>
          a.name.localeCompare(b.name, "ko")
        ),
        searchList: [...state.searchList].sort((a, b) =>
          a.name.localeCompare(b.name, "ko")
        ),
      }));
    } else if (value === "최신순") {
      return set((state) => ({
        list: [...state.list].sort((a, b) => b.id - a.id),
        searchList: [...state.searchList].sort((a, b) => b.id - a.id),
      }));
    } else {
      return set((state) => ({
        list: [...state.list].sort((a, b) => a.id - b.id),
        searchList: [...state.searchList].sort((a, b) => a.id - b.id),
      }));
    }
  },
}));

export default contactStore;
