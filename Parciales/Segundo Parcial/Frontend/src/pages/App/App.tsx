import styles from "./App.module.css";
import MainLayout from "../../layout/MainLayout/MainLayout";
import ECICredit from "../../components/ECICredit/ECICredit"

function App() {
  return (
    <MainLayout
      tytleHeader="ECI Credit"
      body={<ECICredit />}
      footer={<div className={styles.footer}></div>}
    />
  );
}

export default App;
