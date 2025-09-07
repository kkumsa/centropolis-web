<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="tenant-company-staff-panel cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('VOCHISTORYDETAIL.title') }}</h2>
        </div>
        <div class="company-staff-tab-block">
          <TabWrapper :activeTab="activeTab" @selectedTab="switchTab">
            <Tabs title="inconvenience">
              <p class="tble-sub-hdr" v-if="!isComplaintDetail">
                {{ $t('VOCHISTORYDETAIL.total') }}<span>{{ receiveComplaitList?.length }}</span
                >{{ $t('VOCHISTORYDETAIL.items') }}
              </p>
              <div class="table-wrapper inquiry-table pb-0" v-if="!isComplaintDetail">
                <table class="table">
                  <thead>
                    <tr>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.tableHeader.no') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.tableHeader.title') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.tableHeader.typeComplaint') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.tableHeader.status') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.tableHeader.registeredDate') }}
                      </th>
                    </tr>
                  </thead>
                  <tbody v-if="receiveComplaitList?.length">
                    <tr
                      class="cursor-point"
                      v-for="(complaint, index) in receiveComplaitList"
                      :key="index"
                      @click="requestDetailComplaint(complaint.inquiry_id)"
                    >
                      <td class="wd-4">
                        <span class="tag-number t-gray">{{
                          receiveComplaitList?.length - index
                        }}</span>
                      </td>
                      <td>
                        <div class="text-lft">
                          <p>{{ complaint.title }}</p>
                        </div>
                      </td>
                      <td>
                        <span class="tag-number">{{ complaint.type }}</span>
                      </td>
                      <td>
                        <span
                          :class="
                            complaint.status === 'cancelled' || complaint.status === 'rejected'
                              ? 'tag-number t-orange '
                              : complaint.status === 'completed'
                                ? 'tag-number t-gray'
                                : 'tag-number t-black'
                          "
                          >{{ complaint.display_status }}</span
                        >
                      </td>
                      <td>
                        <span class="tag-number">{{ complaint.registered_date }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="mt-24 text-right" v-if="!isComplaintDetail">
                <a
                  @click="
                    $router.push({
                      name: 'CustomerComplaints',
                      params: { id: 0 }
                    })
                  "
                  class="btn small btn-mbl"
                  >{{ $t('VOCHISTORYDETAIL.INCONVENIENCE.inquiryBtn') }}</a
                >
              </div>
              <div class="pagination" v-if="!isComplaintDetail">
                <ul>
                  <li
                    :class="
                      complaintPagination.current_page !== 1
                        ? 'pagination-enable'
                        : 'pagination-disable'
                    "
                  >
                    <a
                      ><img
                        src="@/assets/icons/left-arrow.svg"
                        alt=""
                        @click="
                          requestReceiveComplaintList({
                            limit: this.complaintPagination.pagination_limit,
                            page: 1
                          })
                        "
                    /></a>
                  </li>
                  <li
                    :class="complaintPagination.current_page === index ? 'active' : ''"
                    v-for="index in complaintPagination.total_pages"
                    :key="index"
                  >
                    <a
                      @click="
                        requestReceiveComplaintList({
                          limit: this.complaintPagination.pagination_limit,
                          page: index
                        })
                      "
                      >{{ index }}</a
                    >
                  </li>
                  <li
                    :class="
                      complaintPagination.current_page !== complaintPagination.total_pages
                        ? 'pagination-enable'
                        : 'pagination-disable'
                    "
                  >
                    <a
                      ><img
                        src="@/assets/icons/right-arrow.svg"
                        alt=""
                        @click="
                          requestReceiveComplaintList({
                            limit: this.complaintPagination.pagination_limit,
                            page: this.complaintPagination.total_pages
                          })
                        "
                    /></a>
                  </li>
                </ul>
              </div>

              <!------My page_VOC Application & Inquiry History_Complaints Receipt_Details page-->
              <div class="compliants-receivedbox" v-if="isComplaintDetail && complaintDetailData">
                <div class="complaints-data-header pd-24 mb-60">
                  <h6 class="text-right">
                    {{ complaintDetailData.display_status }}
                  </h6>
                  <div class="personal-cmnhead flex-heading mb-0 flex-center">
                    <h3>{{ complaintDetailData.title }}</h3>
                    <p>{{ complaintDetailData.registered_date }}</p>
                  </div>
                </div>
                <div class="complaints-data-body">
                  <div class="col-row col-form-row">
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{ $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.name') }}</label>
                        <p>{{ complaintDetailData.name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.tenantCompany')
                        }}</label>
                        <p>{{ complaintDetailData.company_name }}</p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{ $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.email') }}</label>
                        <p>
                          <a href="mailto:test1@centropolis.com" target="_blank">{{
                            complaintDetailData.email
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{ $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.contact') }}</label>
                        <p>
                          <a href="callto:01000000000" target="_blank">{{
                              (complaintDetailData.mobile ? complaintDetailData.mobile : "").replace(
                              /^(\d{3})(\d{4})(\d{4})$/,
                              '$1-$2-$3'
                            )
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{ $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.floor') }}</label>
                        <p>
                          <a href="callto:01000000000" target="_blank">{{
                            complaintDetailData.floor
                          }}</a>
                        </p>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="form-group reservation-result">
                        <label>{{
                          $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.inconvenienceType')
                        }}</label>
                        <p>{{ complaintDetailData.type }}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="pd-24 mt-60">
                  <h4 class="inquiry-hdr font-20 mb-20">
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.inquiryDetail') }}
                  </h4>
                  <div class="inquiry-para">
                    <p>{{ complaintDetailData.description }}</p>
                  </div>
                  <figure class="inquiry-img mt-20">
                    <img :src="imgBaseUrl + complaintDetailData.attachment" alt="" />
                  </figure>
                </div>
                <div class="border mt-60"></div>
                <div class="pd-24">
                  <h4 class="inquiry-hdr font-20 mb-20">
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.inquiryAnswer') }}
                  </h4>
                  <div class="inquiry-para">
                    <p>{{ complaintDetailData.response }}</p>
                  </div>
                  <figure class="inquiry-img mt-20" v-show="complaintDetailData.replied_file_path">
                    <img :src="`${imgBaseUrl}${complaintDetailData.replied_file_path}`" alt="" />
                  </figure>
                  <span
                    v-show="complaintDetailData.replied_file_path"
                    style="cursor: pointer"
                    @click="
                      downloadImage(
                        complaintDetailData.replied_file_name_download,
                        complaintDetailData.replied_file_name
                      )
                    "
                  >
                    {{ complaintDetailData.replied_file_name }}
                  </span>
                </div>
                <div class="border mt-60" v-if="complaintDetailData.can_rate === 'n'"></div>
                <div class="pd-24" v-if="complaintDetailData.can_rate === 'n'">
                  <h4 class="inquiry-hdr font-20 mb-20">
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.labels.inquiryRating') }}
                  </h4>
                  <div class="inquiry-para">
                    <VueStarRating
                      v-if="complaintDetailData.can_rate === 'n'"
                      v-model:rating="complaintDetailData.rating"
                      :read-only="true"
                      :increment="0.5"
                      :show-rating="false"
                    ></VueStarRating>
                  </div>
                </div>
                <div class="border mt-60"></div>
                <div class="btn-group mt-60">
                  <button type="button" @click="isComplaintDetail = false" class="btn outline">
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.listBtn') }}
                  </button>
                  <button
                    v-if="complaintDetailData.can_reply === 'y'"
                    type="button"
                    @click="
                      $router.push({
                        name: 'CustomerComplaints',
                        params: { id: complaintDetailData.inquiry_id }
                      })
                    "
                    class="btn"
                  >
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.addInquiryBtn') }}
                  </button>
                  <button
                    v-if="complaintDetailData.can_reply === 'n'"
                    class="btn"
                    style="background-color: lightgrey"
                  >
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.addInquiryBtn') }}
                  </button>
                  <button
                    class="btn outline outline-red"
                    v-if="complaintDetailData.can_rate === 'y'"
                    @click="isOpen = true"
                  >
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.addRatingBtn') }}
                  </button>
                  <button
                    v-if="complaintDetailData.can_complete === 'y'"
                    class="btn"
                    @click="
                      resolveInquiryProcess({
                        complaint_id: complaintDetailData.inquiry_id
                      })
                    "
                  >
                    {{ $t('VOCHISTORYDETAIL.INCONVENIENCE.resolveInquiry') }}
                  </button>
                </div>
              </div>
              <ConfirmationModal
                :isConfirm="isOpen"
                :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
                :confirmBtn="$t('CONFIRMATIONMODAL.submitBtn')"
                @confirm="requestSubmitRating"
                @close="isOpen = false"
              >
                <h5>{{ $t('CONFIRMATIONMODAL.RateUs') }}</h5>
                <p>{{ $t('CONFIRMATIONMODAL.RateUsDescription') }}</p>
                <VueStarRating
                  style="display: flex; justify-content: center"
                  v-model:rating="rating"
                  :show-rating="false"
                ></VueStarRating>
              </ConfirmationModal>
              <SimpleModal
                :isOpen="isErrorBox"
                :btnName="$t(`MODAL.Check`)"
                @close="isErrorBox = false"
              >
                <div v-if="errorMsg">
                  <h5>{{ errorMsg }}</h5>
                </div>
              </SimpleModal>
            </Tabs>
            <Tabs title="lightOut">
              <p class="tble-sub-hdr" v-if="!isLightOutDetail">
                {{ $t('VOCHISTORYDETAIL.total') }}<span>{{ lightOutList?.length }}</span
                >{{ $t('VOCHISTORYDETAIL.items') }}
              </p>
              <div class="table-wrapper management-table" v-if="!isLightOutDetail">
                <table class="table">
                  <thead>
                    <tr>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.LIGHTOUT.tableHeader.no') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.LIGHTOUT.tableHeader.requestedFloor') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.LIGHTOUT.tableHeader.requestDate') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.LIGHTOUT.tableHeader.LightsOutstartTime') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.LIGHTOUT.tableHeader.LightsOutendTime') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.LIGHTOUT.tableHeader.status') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.LIGHTOUT.tableHeader.registeredDate') }}
                      </th>
                    </tr>
                  </thead>
                  <tbody v-if="lightOutList?.length">
                    <tr
                      class="cursor-point"
                      v-for="(lightout, index) in lightOutList"
                      :key="index"
                      @click="requestDetailLightOut(lightout.inquiry_id)"
                    >
                      <td>
                        <span class="t-gray">{{ lightOutList?.length - index }}</span>
                      </td>
                      <td>
                        {{ lightout.requested_floors }}
                      </td>
                      <td>
                        {{ lightout.request_date }}
                      </td>
                      <td>
                        {{
                          lightout.start_time.split(':')[0] +
                          ':' +
                          lightout.start_time.split(':')[1]
                        }}
                      </td>
                      <td>
                        {{
                          lightout.end_time.split(':')[0] + ':' + lightout.end_time.split(':')[1]
                        }}
                      </td>
                      <td>
                        <span
                          :class="
                            lightout.status === 'cancelled' || lightout.status === 'rejected'
                              ? 'tag-number t-orange '
                              : lightout.status === 'completed'
                                ? 'tag-number t-gray'
                                : 'tag-number t-black'
                          "
                          >{{ lightout.display_status }}</span
                        >
                      </td>
                      <td>{{ lightout.registered_date }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="pagination" v-if="!isLightOutDetail">
                <ul>
                  <li
                    :class="
                      lightOutPagination.current_page !== 1
                        ? 'pagination-enable'
                        : 'pagination-disable'
                    "
                  >
                    <a
                      ><img
                        src="@/assets/icons/left-arrow.svg"
                        alt=""
                        @click="
                          requestLightOutList({
                            limit: this.lightOutPagination.pagination_limit,
                            page: 1
                          })
                        "
                    /></a>
                  </li>
                  <li
                    :class="lightOutPagination.current_page === index ? 'active' : ''"
                    v-for="index in lightOutPagination.total_pages"
                    :key="index"
                  >
                    <a
                      @click="
                        requestLightOutList({
                          limit: this.lightOutPagination.pagination_limit,
                          page: index
                        })
                      "
                      >{{ index }}</a
                    >
                  </li>
                  <li
                    :class="
                      lightOutPagination.current_page !== lightOutPagination.total_pages
                        ? 'pagination-enable'
                        : 'pagination-disable'
                    "
                  >
                    <a
                      ><img
                        src="@/assets/icons/right-arrow.svg"
                        alt=""
                        @click="
                          requestLightOutList({
                            limit: this.lightOutPagination.pagination_limit,
                            page: this.lightOutPagination.total_pages
                          })
                        "
                    /></a>
                  </li>
                </ul>
              </div>

              <!-----My page_VOC application & inquiry history_lights off application_details-->
              <div class="signup-items" v-if="isLightOutDetail && lightOutDetailData">
                <div class="personal-cmnhead">
                  <h3>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.title') }}</h3>
                </div>
                <div class="col-row col-form-row">
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.name') }}</label>
                      <p>{{ lightOutDetailData.name }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.tenantCompany') }}</label>
                      <p>{{ lightOutDetailData.company_name }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.email') }}</label>
                      <p>
                        <a href="mailto:test1@centropolis.com" target="_blank">{{
                          lightOutDetailData.email
                        }}</a>
                      </p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.contact') }}</label>
                      <p>
                        <a href="callto:01000000000" target="_blank">{{
                          lightOutDetailData.contact.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
                        }}</a>
                      </p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.requestDate') }}</label>
                      <p>{{ lightOutDetailData.application_date }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.requestedFloor') }}</label>
                      <p>{{ lightOutDetailData.requested_floors }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.lightOutstartTime') }}</label>
                      <p>
                        {{
                          lightOutDetailData.start_time.split(':')[0] +
                          ':' +
                          lightOutDetailData.start_time.split(':')[1]
                        }}
                      </p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.lightOutendTime') }}</label>
                      <p>
                        {{
                          lightOutDetailData.end_time.split(':')[0] +
                          ':' +
                          lightOutDetailData.end_time.split(':')[1]
                        }}
                      </p>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.detail') }}</label>
                      <p>{{ lightOutDetailData.detail }}</p>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.LIGHTOUT.labels.status') }}</label>
                      <p>{{ lightOutDetailData.display_status }}</p>
                    </div>
                  </div>
                </div>
                <div class="text-center mt-60 btn-group">
                  <button type="button" @click="lightoutList" class="btn outline btn-mbl">
                    {{ $t('VOCHISTORYDETAIL.LIGHTOUT.listBtn') }}
                  </button>

                  <button
                    v-if="lightOutDetailData.can_change === 'y'"
                    type="button"
                    @click="
                      requestUpdateStatusLightOut({
                        inquiry_id: lightOutDetailData.inquiry_id,
                        status: 'rejected'
                      })
                    "
                    :class="
                      lightOutDetailData.can_change_button_enabled === 'y'
                        ? 'btn outline small'
                        : 'btn outline disable small'
                    "
                    :style="{
                      cursor:
                        lightOutDetailData.can_change_button_enabled === 'y' ? 'pointer' : 'default'
                    }"
                    :disabled="lightOutDetailData.can_change_button_enabled === 'y' ? false : true"
                  >
                    {{ $t('VOCHISTORYDETAIL.LIGHTOUT.reject') }}
                  </button>
                  <button
                    v-if="lightOutDetailData.can_change === 'y'"
                    type="button"
                    @click="
                      requestUpdateStatusLightOut({
                        inquiry_id: lightOutDetailData.inquiry_id,
                        status: 'approved'
                      })
                    "
                    :class="
                      lightOutDetailData.can_change_button_enabled === 'y'
                        ? 'btn small'
                        : 'btn disable small'
                    "
                    :style="{
                      cursor:
                        lightOutDetailData.can_change_button_enabled === 'y' ? 'pointer' : 'default'
                    }"
                    :disabled="lightOutDetailData.can_change_button_enabled === 'y' ? false : true"
                  >
                    {{ $t('VOCHISTORYDETAIL.LIGHTOUT.approve') }}
                  </button>
                  <!--disable btn  -->
                  <!-- <button type="button"
                                        class="btn outline disable btn-mbl">Reject</button>
                                        <button type="button"
                                        class="btn outline disable btn-mbl">Approve
                                        </button> -->
                </div>
              </div>
            </Tabs>
            <Tabs title="airConditioning">
              <p class="tble-sub-hdr" v-if="!isAirConditioningDetail">
                {{ $t('VOCHISTORYDETAIL.total') }}<span>{{ airConditioningList?.length }}</span
                >{{ $t('VOCHISTORYDETAIL.items') }}
              </p>
              <div class="table-wrapper management-table" v-if="!isAirConditioningDetail">
                <table class="table">
                  <thead>
                    <tr>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.no') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.requestedFloor') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.requestDate') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.uptime') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.downtime') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.usageTime') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.status') }}
                      </th>
                      <th>
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.tableHeader.registeredDate') }}
                      </th>
                    </tr>
                  </thead>
                  <tbody v-if="airConditioningList?.length">
                    <tr
                      class="cursor-point"
                      v-for="(acondition, index) in airConditioningList"
                      :key="index"
                      @click="requestDetailAirConditioning(acondition.inquiry_id)"
                    >
                      <td>
                        <span class="t-gray">{{ airConditioningList?.length - index }}</span>
                      </td>
                      <td>
                        {{ acondition.requested_floors }}
                      </td>
                      <td>
                        {{ acondition.request_date }}
                      </td>
                      <td>
                        {{
                          acondition.start_time.split(':')[0] +
                          ':' +
                          acondition.start_time.split(':')[1]
                        }}
                      </td>
                      <td>
                        {{
                          acondition.end_time.split(':')[0] +
                          ':' +
                          acondition.end_time.split(':')[1]
                        }}
                      </td>
                      <td>
                        {{ acondition.usage_hour }}
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.hourWon') }}
                      </td>
                      <td>
                        <span
                          :class="
                            acondition.status === 'cancelled' || acondition.status === 'rejected'
                              ? 'tag-number t-orange'
                              : acondition.status === 'completed'
                                ? 'tag-number t-gray'
                                : 'tag-number t-black'
                          "
                          >{{ acondition.display_status }}</span
                        >
                      </td>
                      <td>{{ acondition.registered_date }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="pagination" v-if="!isAirConditioningDetail">
                <ul>
                  <li
                    :class="
                      airConditionPagination.current_page !== 1
                        ? 'pagination-enable'
                        : 'pagination-disable'
                    "
                  >
                    <a
                      ><img
                        src="@/assets/icons/left-arrow.svg"
                        alt=""
                        @click="
                          requestAirConditioningList({
                            limit: this.airConditionPagination.pagination_limit,
                            page: 1
                          })
                        "
                    /></a>
                  </li>
                  <li
                    :class="airConditionPagination.current_page === index ? 'active' : ''"
                    v-for="index in airConditionPagination.total_pages"
                    :key="index"
                  >
                    <a
                      @click="
                        requestAirConditioningList({
                          limit: this.airConditionPagination.pagination_limit,
                          page: index
                        })
                      "
                      >{{ index }}</a
                    >
                  </li>
                  <li
                    :class="
                      airConditionPagination.current_page !== airConditionPagination.total_pages
                        ? 'pagination-enable'
                        : 'pagination-disable'
                    "
                  >
                    <a
                      ><img
                        src="@/assets/icons/right-arrow.svg"
                        alt=""
                        @click="
                          requestAirConditioningList({
                            limit: this.airConditionPagination.pagination_limit,
                            page: this.airConditionPagination.total_pages
                          })
                        "
                    /></a>
                  </li>
                </ul>
              </div>

              <!----My page_VOC 신청 & 문의 내역_냉 & 난방 신청-->
              <div class="signup-items" v-if="isAirConditioningDetail && airConditioningDetailData">
                <div class="personal-cmnhead">
                  <h3>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.title') }}</h3>
                </div>
                <div class="col-row col-form-row">
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.name') }}</label>
                      <p>{{ airConditioningDetailData.name }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{
                        $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.tenantCompany')
                      }}</label>
                      <p>{{ airConditioningDetailData.company_name }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.email') }}</label>
                      <p>
                        <a href="mailto:test1@centropolis.com" target="_blank">{{
                          airConditioningDetailData.email
                        }}</a>
                      </p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.contact') }}</label>
                      <p>
                        <a href="callto:01000000000" target="_blank">{{
                          airConditioningDetailData.contact.replace(
                            /^(\d{3})(\d{4})(\d{4})$/,
                            '$1-$2-$3'
                          )
                        }}</a>
                      </p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.requestDate') }}</label>
                      <p>{{ airConditioningDetailData.request_date }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{
                        $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.requestedFloor')
                      }}</label>
                      <p>{{ airConditioningDetailData.requested_floors }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{
                        $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.heating/cooling')
                      }}</label>
                      <p>{{ airConditioningDetailData.type }}</p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.uptime') }}</label>
                      <p>
                        {{
                          airConditioningDetailData.start_time.split(':')[0] +
                          ':' +
                          airConditioningDetailData.start_time.split(':')[1]
                        }}
                      </p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.usageTime') }}</label>
                      <p>
                        {{ airConditioningDetailData.usage_hour }}
                        {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.hourWon') }}
                      </p>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.status') }}</label>
                      <p>{{ airConditioningDetailData.display_status }}</p>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-group reservation-result">
                      <label>{{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.labels.detail') }}</label>
                      <p>{{ airConditioningDetailData.detail }}</p>
                    </div>
                  </div>
                </div>
                <div class="text-center mt-60 btn-group">
                  <button type="button" @click="HeatingCoolingList" class="btn outline btn-mbl">
                    {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.listBtn') }}
                  </button>
                  <button
                    v-if="airConditioningDetailData.can_change === 'y'"
                    type="button"
                    @click="
                      requestUpdateStatusHeatingCooling({
                        inquiry_id: airConditioningDetailData.inquiry_id,
                        status: 'rejected'
                      })
                    "
                    :class="
                      airConditioningDetailData.can_change_button_enabled === 'y'
                        ? 'btn outline small'
                        : 'btn outline disable small'
                    "
                    :style="{
                      cursor:
                        airConditioningDetailData.can_change_button_enabled === 'y'
                          ? 'pointer'
                          : 'default'
                    }"
                    :disabled="
                      airConditioningDetailData.can_change_button_enabled === 'y' ? false : true
                    "
                  >
                    {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.reject') }}
                  </button>
                  <button
                    v-if="airConditioningDetailData.can_change === 'y'"
                    type="button"
                    @click="
                      requestUpdateStatusHeatingCooling({
                        inquiry_id: airConditioningDetailData.inquiry_id,
                        status: 'approved'
                      })
                    "
                    :class="
                      airConditioningDetailData.can_change_button_enabled === 'y'
                        ? 'btn small'
                        : 'btn disable small'
                    "
                    :style="{
                      cursor:
                        airConditioningDetailData.can_change_button_enabled === 'y'
                          ? 'pointer'
                          : 'default'
                    }"
                    :disabled="
                      airConditioningDetailData.can_change_button_enabled === 'y' ? false : true
                    "
                  >
                    {{ $t('VOCHISTORYDETAIL.AIRCONDITIONING.approve') }}
                  </button>
                  <!--disable btn  -->
                  <!-- <button type="button"
                                        class="btn outline disable btn-mbl">Reject</button>
                                        <button type="button"
                                        class="btn outline disable btn-mbl">Approve
                                        </button> -->
                </div>
              </div>
            </Tabs>
          </TabWrapper>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import VocService from '../../../services/API/VocService'
import ManagerService from '../../../services/API/MangerServices'
import ConfirmationModal from '@/components/ConfimationModal.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import { store } from '@/store/index'
export default {
  name: 'VocApplicationInquiryDetails',
  components: {
    Tabs,
    TabWrapper,
    Breadcrumb,
    ConfirmationModal,
    SimpleModal
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      if (this.activeTab === 'inconvenience') {
        // this.requestReceiveComplaintList({ page: 1, limit: 10 })
        if (this.isComplaintDetail) {
          this.requestDetailComplaint(this.inconvienceinquiry_id)
        }
      } else if (this.activeTab === 'lightOut') {
        // this.requestLightOutList({ page: 1, limit: 10 })
        if (this.isLightOutDetail) {
          this.requestDetailLightOut(this.lightoutinquiry_id)
        }
      } else if (this.activeTab === 'airConditioning') {
        // this.requestAirConditioningList({ page: 1, limit: 10 })
        if (this.isAirConditioningDetail) {
          this.requestDetailAirConditioning(this.airinquiry_id)
        }
      }
      this.requestReceiveComplaintList({ page: 1, limit: 10 })
      this.requestLightOutList({ page: 1, limit: 10 })
      this.requestAirConditioningList({ page: 1, limit: 10 })
    }
  },
  data() {
    return {
      activeTab: 'inconvenience',
      rating: 0,
      isErrorBox: false,
      errorMsg: '',
      isOpen: false,
      imgBaseUrl: import.meta.env.VITE_SITE_BASE_URL,
      inconvienceinquiry_id: '',
      lightoutinquiry_id: '',
      airinquiry_id: '',
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'myPage',
          navigate: 'MyPage',
          isChild: 'Home'
        },
        {
          name: 'vocApplicationHistory',
          navigate: '',
          isChild: 'MyPage'
        }
      ],
      isComplaintDetail: false,
      isLightOutDetail: false,
      isAirConditioningDetail: false,
      complaintDetailData: '',
      lightOutDetailData: '',
      airConditioningDetailData: '',
      receiveComplaitList: [],
      lightOutList: [],
      airConditioningList: [],
      complaintPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      lightOutPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      airConditionPagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      }
    }
  },

  created() {
    this.VocService = new VocService()
    this.ManagerService = new ManagerService()
    this.requestReceiveComplaintList({ page: 1, limit: 10 })
    this.requestLightOutList({ page: 1, limit: 10 })
    this.requestAirConditioningList({ page: 1, limit: 10 })
  },

  methods: {
    async resolveInquiryProcess(data) {
      try {
        this.VocService.resolveInquiry(data).then(() => {
          this.complaintDetailData.can_reply = 'n'
          this.complaintDetailData.can_complete = 'n'
          this.complaintDetailData.display_status = 'Completed'
        })
      } catch (err) {
        console.log(err)
      }
    },
    downloadImage(code, name) {
      try {
        const blob = new Blob([atob(code)], { type: 'image/png' })
        const downloadLink = document.createElement('a')
        downloadLink.href = URL.createObjectURL(blob)
        downloadLink.download = name
        downloadLink.style.display = 'none'

        document.body.appendChild(downloadLink)
        downloadLink.click()
        document.body.removeChild(downloadLink)
      } catch (err) {
        console.log(err)
      }
    },
    async requestSubmitRating() {
      try {
        const data = {
          complaint_id: this.inconvienceinquiry_id,
          rating: this.rating
        }
        this.VocService.submitRating(data)
          .then((res) => {
            console.log('res', res)
            this.complaintDetailData.can_rate = 'n'
            this.complaintDetailData.rating = this.rating
            this.isOpen = false
            this.isErrorBox = true
            this.errorMsg = res?.message
            this.rating = 0
          })
          .catch((err) => {
            console.log(err)
            this.isErrorBox = true
            this.isOpen = false
            this.rating = 0
            const error = err?.response?.data
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log('err', err)
      }
    },
    lightoutList() {
      try {
        this.requestLightOutList({ page: 1, limit: 10 })
        this.isLightOutDetail = false
        this.isAirConditioningDetail = false
      } catch (err) {
        console.log(err)
      }
    },
    HeatingCoolingList() {
      try {
        this.requestAirConditioningList({ page: 1, limit: 10 })
        this.isAirConditioningDetail = false
      } catch (err) {
        console.log(err)
      }
    },
    async requestUpdateStatusLightOut(data) {
      try {
        this.ManagerService.updatestatusLightOut(data).then((res) => {
          console.log('res', res)
          this.requestDetailLightOut(this.lightoutinquiry_id)
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestUpdateStatusHeatingCooling(data) {
      try {
        this.ManagerService.updatestatusHeatingCooling(data).then((res) => {
          console.log('res', res)
          this.requestDetailAirConditioning(this.airinquiry_id)
        })
      } catch (err) {
        console.log(err)
      }
    },
    switchTab(tab) {
      try {
        this.activeTab = tab
      } catch (err) {
        console.log(err)
      }
    },
    setPagination(data, category) {
      if (category === 'inconvenience') {
        this.complaintPagination.current_page = data.current_page
        this.complaintPagination.total_pages = data.total_pages
        this.complaintPagination.total_records = data.total_records
        this.complaintPagination.pagination_limit = data.pagination_limit
      } else if (category === 'lightOut') {
        this.lightOutPagination.current_page = data.current_page
        this.lightOutPagination.total_pages = data.total_pages
        this.lightOutPagination.total_records = data.total_records
        this.lightOutPagination.pagination_limit = data.pagination_limit
      } else if (category === 'airConditioning') {
        this.airConditionPagination.current_page = data.current_page
        this.airConditionPagination.total_pages = data.total_pages
        this.airConditionPagination.total_records = data.total_records
        this.airConditionPagination.pagination_limit = data.pagination_limit
      }
    },

    async requestReceiveComplaintList(data) {
      try {
        this.VocService.getReceiveComplaitList(data).then((res) => {
          this.receiveComplaitList = res?.inquiry_data
          this.setPagination(res, 'inconvenience')
          console.log(this.receiveComplaitList)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async requestLightOutList(data) {
      try {
        this.VocService.getLightOutList(data).then((res) => {
          this.lightOutList = res?.inquiry_data
          this.setPagination(res, 'lightOut')
          console.log(this.lightOutList)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async requestAirConditioningList(data) {
      try {
        this.VocService.getAirConditioningList(data).then((res) => {
          this.airConditioningList = res?.inquiry_data
          this.setPagination(res, 'airConditioning')
          console.log(this.airConditioningList)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async requestDetailComplaint(id) {
      try {
        this.inconvienceinquiry_id = id
        this.isComplaintDetail = true
        this.VocService.getReceiveComplaintDetail({
          inquiry_id: this.inconvienceinquiry_id || id
        }).then((res) => {
          this.complaintDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    },

    async requestDetailLightOut(id) {
      try {
        this.lightoutinquiry_id = id
        this.isLightOutDetail = true
        this.VocService.getLightOutDetail({
          inquiry_id: this.lightoutinquiry_id || id
        }).then((res) => {
          this.lightOutDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    },

    async requestDetailAirConditioning(id) {
      try {
        this.airinquiry_id = id
        this.isAirConditioningDetail = true
        this.VocService.getAirConditioningDetail({
          inquiry_id: this.airinquiry_id || id
        }).then((res) => {
          this.airConditioningDetailData = res
        })
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>
