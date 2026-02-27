import { defineStore } from 'pinia'

export const useMyGlobalsVariablesStore = defineStore({
  id: 'globalsVariables',
  state: () => ({ 
    activeSidebar: false,
    equipament: null,
    loan: null,
  }),
  actions: {
    openSidebar() {
      this.activeSidebar = true;
    },
    closeSidebar() {
      this.activeSidebar = false;
    },
    insertEquipament(equipament) {
      this.equipament = equipament;
    },
    insertLoan(loan) {
      this.loan = loan;
    }
  }
})
