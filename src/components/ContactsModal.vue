<template>
  <div class="modal-overlay" v-if="isContact">
    <div class="modal lg">
      <div class="modal-content mb-0">
        <button class="modal-close-icon" @click="$emit('close')">
          <img src="@/assets/icons/modal-close.svg" alt="" />
        </button>
        <h4>{{ $t('CUSTOMERSERVICE.tableTitle') }}</h4>
        <div class="table-wrapper">
          <table class="table">
            <thead>
              <tr>
                <th v-for="header in tableHeader" :key="header">
                  {{ $t(`CUSTOMERSERVICE.tableHeader.${header}`) }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in tableData" :key="item">
                <td>
                  {{ $t(`CUSTOMERSERVICE.tableData.${item.row}.${item.item1}`) }}
                </td>
                <td>
                  <a href="tel:0200000000">{{
                    $t(`CUSTOMERSERVICE.tableData.${item.row}.${item.item2}`)
                  }}</a>
                </td>
                <td>
                  {{ $t(`CUSTOMERSERVICE.tableData.${item.row}.${item.item3}`) }}
                </td>
                <!--td> 오전 00시 ~ 오후 00시</td-->
              </tr>
            </tbody>
          </table>
        </div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactsModal',
  props: ['isContact', 'btnName'],
  data() {
    return {
      tableHeader: ['Type', 'ContactNumber', 'OperationHours'],
      tableData: [
        {
          row: 'firstRow',
          item1: 'ReservationInquiry',
          item2: 'Contact',
          item3: 'operatingHour'
        },
        // { row: "secondRow", item1: "VOCInquiry", item2: "Contact", item3: "operatingHour" },
        {
          row: 'thiredRow',
          item1: 'VisitorInquiry',
          item2: 'Contact',
          item3: 'operatingHour'
        }
      ]
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  padding: 20px;
  z-index: 1000;
}
</style>
