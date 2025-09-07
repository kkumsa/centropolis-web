<template>
  <InnerBanner :BannerImage="banner" BannerTitle="About us" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center" data-aos="fade-down">
        <h2>{{ $t('OTHERSERVICE.subTitle') }}</h2>
        <h4>{{ $t('OTHERSERVICE.title') }}</h4>
      </div>
      <div class="number-info-outr">
        <div class="number-info-innr">
          <div class="number-info-top other-serv">
            <figure>
              <img src="@/assets/images/serv-banner1.jpg" alt="" />
            </figure>
            <div class="number-info-content">
              <h3 class="map-hdr">{{ $t('OTHERSERVICE.CarWash') }}</h3>
              <p>{{ $t('OTHERSERVICE.CarWashService') }}</p>
            </div>
          </div>
          <div class="number-info-bottom other-serv-btm">
            <div class="small-container">
              <h4 class="map-hdr">{{ $t('OTHERSERVICE.OperatingHours') }}</h4>
              <h5 class="mb-60">{{ $t('OTHERSERVICE.Woori') }}</h5>
              <h6>{{ $t('OTHERSERVICE.tableTitleFirst') }}</h6>
              <div class="table-wrapper">
                <table class="table service-table no-btm-border">
                  <thead>
                    <tr>
                      <th v-for="(header, index) in tableHeaderFirst" :key="index">
                        {{ $t(`OTHERSERVICE.tableHeaderFirst.${header}`) }}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in tableDataFirst" :key="item">
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataFirst.${item.row}.${item.item1}`) }}
                      </td>
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataFirst.${item.row}.${item.item2}`) }}
                      </td>
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataFirst.${item.row}.${item.item3}`) }}
                      </td>
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataFirst.${item.row}.${item.item4}`) }}
                      </td>
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataFirst.${item.row}.${item.item5}`) }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div class="number-info-innr">
          <div class="number-info-top other-serv">
            <figure>
              <img src="@/assets/images/serv-banner2.jpg" alt="" />
            </figure>
            <div class="number-info-content">
              <h3 class="map-hdr">
                {{ $t('OTHERSERVICE.PremiumShoecareRepairShop') }}
              </h3>
              <p>{{ $t('OTHERSERVICE.ShoeCleaningService') }}</p>
            </div>
          </div>
          <div class="number-info-bottom other-serv-btm">
            <div class="small-container">
              <h4 class="map-hdr">{{ $t('OTHERSERVICE.Inquiry') }}</h4>
              <h5 class="mb-60">{{ $t('OTHERSERVICE.CentropolisB7') }}</h5>
              <h6>{{ $t('OTHERSERVICE.tableTitleSecond') }}</h6>
              <div class="table-wrapper">
                <table class="table service-table">
                  <thead>
                    <tr>
                      <th v-for="(header, index) in tableHeaderSecond" :key="index">
                        {{ $t(`OTHERSERVICE.tableHeaderSecond.${header}`) }}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in tableDataSecond" :key="item">
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataSecond.${item.row}.${item.item1}`) }}
                      </td>
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataSecond.${item.row}.${item.item2}`) }}
                      </td>
                      <td>
                        {{ $t(`OTHERSERVICE.tableDataSecond.${item.row}.${item.item3}`) }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="important-content">
                {{ $t('OTHERSERVICE.specialNote') }}
              </p>
            </div>
          </div>
        </div>
        <div class="number-info-innr">
          <div class="number-info-top other-serv">
            <figure>
              <img src="@/assets/images/serv-banner5.jpg" alt="" />
            </figure>
            <div class="number-info-content">
              <h3 class="map-hdr">
                {{ $t('OTHERSERVICE.MailroomServiceTitle') }}
              </h3>
              <p>{{ $t('OTHERSERVICE.MailroomServiceSubTitle') }}</p>
            </div>
          </div>
          <div class="number-info-bottom other-serv-btm">
            <div class="small-container">
              <h4 class="map-hdr">{{ $t('OTHERSERVICE.OperationHours') }}</h4>
              <h5>{{ $t('OTHERSERVICE.Woorivision') }}</h5>
              <!-- <h5 class="mb-60">{{ $t('OTHERSERVICE.Woorivision') }}</h5> -->

              <h6>{{ $t('OTHERSERVICE.MonthlyCharge') }}</h6>
              <div class="table-wrapper">
                <table class="table service-table">
                  <thead>
                    <tr>
                      <th v-for="(header, index) in tableHeaderLast" :key="index">
                        {{ $t(`OTHERSERVICE.tableHeaderLast.${header}`) }}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in tableDataLast" :key="item">
                      <td
                        class="w-36 text-left"
                        v-html="$t(`OTHERSERVICE.tableDataLast.${item.row}.${item.item1}`)"
                      ></td>
                      <!-- <td class="w-28" v-html='$t(`OTHERSERVICE.tableDataLast.${item.row}.${item.item2}`)'></td>
                                            <td class="text-center" v-html='$t(`OTHERSERVICE.tableDataLast.${item.row}.${item.item3}`)'></td> -->
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div class="number-info-innr">
          <div class="number-info-top other-serv">
            <figure>
              <img src="@/assets/images/serv-banner3.jpg" alt="" />
            </figure>
            <div class="number-info-content">
              <h3 class="map-hdr">
                {{ $t('OTHERSERVICE.UmbrellaRentalServiceTitle') }}
              </h3>
              <p>{{ $t('OTHERSERVICE.UmbrellaRentalServiceSubTitle') }}</p>
            </div>
          </div>
          <div class="number-info-bottom other-serv-btm">
            <div class="small-container">
              <!-- <h4 class="map-hdr">{{ $t('OTHERSERVICE.Contact') }}</h4> -->
              <h5>{{ $t('OTHERSERVICE.3FInformationDesk') }}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import BannerImage from '@/assets/images/about-us-banner.jpg'
export default {
  name: 'ExecutiveLoungeReservation',
  components: {
    InnerBanner,
    Breadcrumb
  },
  data() {
    return {
      banner: BannerImage,
      tableHeaderFirst: ['Assortment', '5timesWeek', '3timesWeek', 'TwiceWeek', 'OnceWeek'],
      tableHeaderSecond: ['Assortment', 'Service', 'OnceWeek'],
      tableHeaderLast: ['Services'],
      tableDataFirst: [
        {
          row: 'firstRow',
          item1: 'Assortment',
          item2: '5timesWeek',
          item3: '3timesWeek',
          item4: 'TwiceWeek',
          item5: 'OnceWeek'
        },
        {
          row: 'secondRow',
          item1: 'Assortment',
          item2: '5timesWeek',
          item3: '3timesWeek',
          item4: 'TwiceWeek',
          item5: 'OnceWeek'
        },
        {
          row: 'thiredRow',
          item1: 'Assortment',
          item2: '5timesWeek',
          item3: '3timesWeek',
          item4: 'TwiceWeek',
          item5: 'OnceWeek'
        },
        {
          row: 'fourthRow',
          item1: 'Assortment',
          item2: '5timesWeek',
          item3: '3timesWeek',
          item4: 'TwiceWeek',
          item5: 'OnceWeek'
        }
      ],
      tableDataSecond: [
        {
          row: 'firstRow',
          item1: 'Assortment',
          item2: 'Service',
          item3: 'OnceWeek'
        },
        {
          row: 'secondRow',
          item1: 'Assortment',
          item2: 'Service',
          item3: 'OnceWeek'
        }
      ],
      tableDataLast: [
        {
          row: 'firstRow',
          item1: 'firstColumnData',
          item2: 'secondColumnData',
          item3: 'lastColumnData'
        }
      ],

      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'aboutUs',
          navigate: 'About',
          isChild: 'About'
        },
        {
          name: 'otherServices',
          navigate: '',
          isChild: 'About'
        }
      ]
    }
  }
}
</script>
