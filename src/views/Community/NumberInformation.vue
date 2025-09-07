<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Community" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="number-info-sec cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('CUSTOMERSERVICE.subTitle') }}</h2>
        <h4>{{ $t('CUSTOMERSERVICE.title') }}</h4>
      </div>
      <div class="number-info-outr">
        <div class="number-info-innr">
          <div class="number-info-top">
            <figure><img src="@/assets/images/bck1.jpg" alt="" /></figure>
            <div class="number-info-content">
              <h3 class="map-hdr">{{ $t('CUSTOMERSERVICE.imageTitle') }}</h3>
              <!-- <p>{{ $t('CUSTOMERSERVICE.imageSubTitle') }}</p> -->
            </div>
          </div>
          <div class="number-info-bottom">
            <p>
              <span><img src="@/assets/icons/tel.svg" alt="" /></span
              ><a class="map-hdr" href="tel:020000000">{{ $t('CUSTOMERSERVICE.contact') }}</a>
            </p>
            <ul>
              <li>
                <span>{{ $t('CUSTOMERSERVICE.OperatingHours') }}</span>
                {{ $t('CUSTOMERSERVICE.OperatingHoursValue') }}
              </li>
              <!-- <li>
                            <span>{{ $t('CUSTOMERSERVICE.LunchBreak') }}</span>
                            {{ $t('CUSTOMERSERVICE.LunchBreakValue') }}
                        </li> -->
            </ul>
            <a @click="isContact = true" class="btn outline"
              >{{ $t('CUSTOMERSERVICE.FindmoreContacts') }} <span class="btn-plus">+</span></a
            >
          </div>
        </div>
      </div>
    </div>
    <ContactsModal :isContact="isContact" :btnName="btnName" @close="isContact = false">
    </ContactsModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import NumberInformationService from '../../services/API/NumberInformationService'
import ContactsModal from '@/components/ContactsModal.vue'
import BannerImage from '@/assets/images/community-banner.jpg'
export default {
  name: 'NumberInformation',
  components: {
    InnerBanner,
    Breadcrumb,
    ContactsModal
  },

  data() {
    return {
      banner: BannerImage,
      search: '',
      filterInquiryList: [],
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'community',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'customerServiceCenter',
          navigate: '',
          isChild: 'NumberInformation'
        }
      ],
      selected: [],
      render: true,
      display: false,
      position: 'center',
      visibleLeft: false,
      visibleRight: false,
      visibleTop: false,
      visibleBottom: false,
      visibleFull: false,
      value: '',
      selectedAutoValue: { name: '' },
      autoFilteredValue: [],
      dropdownValues: '',
      dropdownstatusValues: '',
      dropdownValue: null,
      totalrecords: '',
      pagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      inquiryList: [],
      loading1: true,
      idFrozen: false,
      products: null,
      expandedRows: [],
      id: [],
      name: '',
      email: '',
      mobile: '',
      title: '',
      description: '',
      password: null,
      user_id: '',
      search_text: '',
      search_title: '',
      search_description: '',
      attachment_file_name: '',
      isContact: false
    }
  },

  created() {
    this.numberInformationService = new NumberInformationService()
  },
  watch: {
    'pagination.pagination_limit'(val) {
      this.numberInformationList({ limit: val, page: 1 })
    }
  },
  mounted() {
    this.numberInformationList({
      limit: this.pagination.pagination_limit,
      page: 1
    })
  },

  methods: {
    searchItem(event) {
      const search = event.target.value
      if (!this.inquiryList.length) {
        return []
      }

      this.filterInquiryList = this.inquiryList.filter((item) => {
        return search
          .toLowerCase()
          .split(' ')
          .every(
            (v) =>
              item['id'].toString().toLowerCase().includes(v) ||
              item['name'].toLowerCase().includes(v) ||
              item['title'].toLocaleLowerCase().includes(v) ||
              item['created_date'].toString().toLowerCase().includes(v)
          )
      })
    },

    numberInformationList(data) {
      this.loading1 = true
      this.numberInformationService
        .getNumberInformationList(data)
        .then((res) => {
          console.log(res.data)
          this.loading1 = false
          this.inquiryList = res.data.inquiry_data

          console.log('response', res)
          this.setPagination(res.data)
        })
        .catch((err) => {
          this.loading1 = false
          console.log(err)
        })
    },

    setPagination(data) {
      this.pagination.current_page = data.current_page
      this.pagination.total_pages = data.total_pages
      this.pagination.total_records = data.total_records
      this.pagination.pagination_limit = data.pagination_limit
    },

    // get_paginator_page(total, active) {
    //     return utils.paginate(total, active);
    // },

    paginate(page) {
      this.loading1 = true
      this.numberInformationService
        .getNumberInformationList({
          page: page,
          limit: this.pagination.pagination_limit,
          title_en: this.title_en
        })
        .then((res) => {
          this.customer1 = res.data.inquiry_data
          this.totalrecords = res.data.total_records
          console.log('paginate', this.customer1)
          console.log('paginatetotal', this.totalrecords)
          this.pagination.current_page = page
          this.loading1 = false
          // console.log(res.data);
        })
        .catch((err) => console.log(err))
    },

    searchNumberInformation() {
      if (
        this.search_title !== '' ||
        this.search_description !== '' ||
        this.start_date !== '' ||
        this.end_date !== '' ||
        this.status !== ''
      ) {
        let searchParams = {
          limit: this.pagination.pagination_limit,
          page: 1,
          search_title: this.search_title,
          search_description: this.search_description,
          start_date: this.searchdate,
          end_date: this.searchenddate,
          status: this.status
        }

        console.log('searchParams', searchParams)
        // this.customer1 = true;
        this.numberInformationService
          .getNumberInformationList(searchParams)
          .then((res) => {
            console.log('res', res)
            this.inquiryList = res.data.inquiry_data
            console.log('searchPost', this.inquiryList)
            this.setPagination(res.data)
            this.loading1 = false
          })
          .catch(() => {
            this.inquiryList = []
            this.loading1 = false
          })
      }
    }
  }
}
</script>
