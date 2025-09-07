<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Community" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="notice-sec cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('COMMUNITY.subTitle') }}</h2>
        <h4>{{ $t('COMMUNITY.title') }}</h4>
      </div>
      <div>
        <div class="community-form">
          <select v-model="filterTitle">
            <option value="" disabled>
              {{ $t('COMMUNITY.filterOptions.placeholder') }}
            </option>
            <option value="title">
              {{ $t('COMMUNITY.filterOptions.title') }}
            </option>
            <!-- <option value="description">{{ $t('NOTICE.filterOptions.description') }}</option> -->
          </select>
          <div class="search-box">
            <input type="text" :placeholder="$t('COMMUNITY.searchPlaceholder')" v-model="search" />
            <input type="button" @click.prevent="searchItem" class="search-btn" />
          </div>
        </div>
      </div>
      <div class="table-wrapper">
        <table class="table">
          <!-- searched item notice list -->
          <tbody v-if="commuList?.length">
            <tr
              style="cursor: pointer"
              v-for="commu in commuList"
              :key="commu.community_id"
              @click="
                $router.push({
                  name: 'CommunityDetail',
                  params: { id: commu.community_id }
                })
              "
            >
              <td class="wd-8" style="text-align: center">
                <span class="numb"><img src="@/assets/icons/speakerhigh.svg" alt="" /></span>
              </td>
              <!-- <td class="wd-8" style="text-align: center;"><span class="tag-number t-gray">{{ notice.notice_id }}</span></td> -->
              <!-- <td class="wd-12" style="text-align: center;"><span class="cat-gray">{{ commu.description
                            }}</span></td> -->
              <td class="wd-70" style="text-align: left">{{ commu.title }}</td>
              <td class="wd-10" style="text-align: center">
                {{ commu.created_date }}
              </td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr>
              <td>{{ $t('TABLE.NORECORD') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="pagination">
        <ul>
          <li :class="pagination.current_page !== 1 ? 'pagination-enable' : 'pagination-disable'">
            <a
              ><img
                src="@/assets/icons/left-arrow.svg"
                alt="left"
                @click="
                  noticeManagementList({
                    limit: this.pagination.pagination_limit,
                    page: 1
                  })
                "
            /></a>
          </li>
          <li
            :class="pagination.current_page === index ? 'active' : ''"
            v-for="index in pagination.total_pages"
            :key="index"
          >
            <a
              @click="
                noticeManagementList({
                  limit: this.pagination.pagination_limit,
                  page: index
                })
              "
              >{{ index }}</a
            >
          </li>
          <li
            :class="
              pagination.current_page !== pagination.total_pages
                ? 'pagination-enable'
                : 'pagination-disable'
            "
          >
            <a
              ><img
                src="@/assets/icons/right-arrow.svg"
                alt="right"
                @click="
                  noticeManagementList({
                    limit: this.pagination.pagination_limit,
                    page: this.pagination.total_pages
                  })
                "
            /></a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import CommunityService from '@/services/API/CommunityService.js'
import { store } from '@/store/index'
import BannerImage from '@/assets/images/community-banner.jpg'
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Community',
  components: {
    InnerBanner,
    Breadcrumb
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },

  data() {
    return {
      banner: BannerImage,
      search: '',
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
        }
        // {
        //     name: 'notice',
        //     navigate: '',
        //     isChild: 'Notice'
        // }
      ],

      totalrecords: '',
      pagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      commuList: [],
      filterTitle: '',
      isLoggedin: localStorage.getItem('access_token')
    }
  },

  created() {
    this.CommunityService = new CommunityService()
  },
  watch: {
    'pagination.pagination_limit'(val) {
      this.communityList({ limit: val, page: 1 })
    },
    getLangId() {
      this.communityList({ limit: this.pagination.pagination_limit, page: 1 })
    }
  },
  mounted() {
    this.communityList({ limit: this.pagination.pagination_limit, page: 1 })
  },

  methods: {
    async searchItem() {
      try {
        let data = {
          limit: this.pagination.pagination_limit,
          page: 1,
          search_by: this.filterTitle,
          search_text: this.search,
          user_id: this.isLoggedin ? localStorage.getItem('user_id') : ''
        }

        this.CommunityService.getCommunitiesList(data)
          .then((res) => {
            this.commuList = res.community.sort((a, b) => {
              return new Date(b.created_date) - new Date(a.created_date)
            })
            this.setPagination(res)
          })
          .catch((err) => {
            console.log(err)
          })
      } catch (err) {
        console.log(err)
      }
    },
    async communityList(data) {
      try {
        this.CommunityService.getCommunitiesList(data)
          .then((res) => {
            console.log('response', res)
            this.commuList = res.community.sort((a, b) => {
              return new Date(b.created_date) - new Date(a.created_date)
            })

            this.setPagination(res)
          })
          .catch((err) => {
            console.log(err)
          })
      } catch (err) {
        console.log(err)
      }
    },

    setPagination(data) {
      this.pagination.current_page = data.current_page
      this.pagination.total_pages = data.total_pages
      this.pagination.total_records = data.total_records
      this.pagination.pagination_limit = data.pagination_limit
    }
  }
}
</script>
