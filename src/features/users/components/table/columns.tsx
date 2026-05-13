interface UserRow {
  id: number;
  fullName: string;
  phone: string;
  region: string;
  city: string;
  role: string;
  active: boolean;
}

export const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: 'F.I.SH',
    dataIndex: 'fullName',
    key: 'fullName',
    sorter: (a: UserRow, b: UserRow) => a.fullName.localeCompare(b.fullName),

  },
  {
    title: 'Telefon',
    dataIndex: 'phone',
    key: 'phone',
  },
  {
    title: 'Viloyat',
    dataIndex: 'region',
    key: 'region',
        sorter: (a: UserRow, b: UserRow) => a.fullName.localeCompare(b.fullName),

  },
  {
    title: 'Shahar',
    dataIndex: 'city',
    key: 'city',
  },
  {
    title: 'Rol',
    dataIndex: 'role',
    key: 'role',
  },
  {
    title: 'Holat',
    dataIndex: 'active',
    key: 'active',
    render: (active: boolean) => (
      <span
        style={{
          padding: "4px 10px",
          borderRadius: "8px",
          color: "#fff",
          background: active ? "rgb(71 110 51)" : "rgb(188 96 96)",
          fontSize: "12px",
        }}
      >
        {active ? "Faol" : "Faol emas"}
      </span>
    )
  },
  {
    title: 'Amal',
    dataIndex: 'action',
    key: 'action',
    render: (value: boolean, row: UserRow) => (
      (() => {
        void value;
        return (
      <span
        style={{
          padding: "4px 10px",
          borderRadius: "4px",
          color: "#fff",
          cursor: "pointer",
          background: row?.active ? "rgb(188 96 96)" : "rgb(71 110 51)",
          fontSize: "12px",
        }}
      >
        {row?.active ? "Bloklash" : "Blokdan chiqarish"}
      </span>
        );
      })()
    )
  },
];