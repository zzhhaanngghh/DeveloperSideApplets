<template>
	<view class="container">
		<!-- <owner-echart></owner-echart> -->
		<question-echart :all="sumList.totalCount" :wip="sumList.notPassCount" :ip='sumList.passCount'
			:nodeList='sumList.nodeList'>
		</question-echart>
		<right-popup-query-question :show="show" @click="query" :bottomRadios.sync="sortRadios" :topRadios="timeRadios"
			:bottomTitle="bottomTitle"></right-popup-query-question>
		<view class="tab-content">
			<view class="title" @click="()=>show = true">
				<text>{{queryTime}}· {{querySort}} · {{queryPoint}} ></text>
			</view>
			<view class="pixs" v-if="progressList.length!=0">
				<view v-for="(progress ,index) in progressList" :key="index">
					<view class="pix-box" @click="goToProgress(progress)">
						<image :src="getSrc(progress.images)" class="pix"></image>
						<view class="buttom">
							<text class="photographer">拍摄者：{{progress.photographer}}</text>
							<text class="date">{{progress.createTime}}</text>
						</view>
					</view>
				</view>
				<u-checkbox-group :showCheckBox="showCheckbox" v-model="checkboxValue" placement="column" size="30">
					<u-checkbox activeColor=" #E62029" :customStyle="{marginBottom: '8px'}"
						v-for="(item, index) in progressListUpload" :key="index" :name="item.faultId" shape="circle">
						<view slot="content">
							<data-checked-item :item="item" :showCheckbox="showCheckbox">
							</data-checked-item>
						</view>
					</u-checkbox>
				</u-checkbox-group>
			</view>
			<!-- 为空数据时候 -->
			<u-empty v-if="progressList.length== 0" text="暂无记录~" icon="/static/nodata.png" marginTop="166rpx"
				width="200rpx" height="131rpx">
			</u-empty>
		</view>
		<!-- 底部栏 -->
		<view class="bottom-line" v-if="showCheckbox">
			<!-- <u-radio-group> -->
			<u-radio @change="changeRadio" label="全选" activeColor="#E62029" size="28rpx"></u-radio>
			<!-- </u-radio-group> -->
			<view class="btns">
				<text class="rm" @click="deleteRecord">删除</text>
				<text class="out" @click="output">导出</text>
			</view>
		</view>
	</view>
</template>

<script>
	import _question from "@/common/question.js"
	import _utils from "@/common/_utils.js"
	import _public from "@/common/public.js"
	import _constant from "@/common/constant.js"
	//下面是演示数据，您的项目不需要引用，数据需要您从服务器自行获取
	export default {
		name: "project-quality",
		props: {
			node: Object
		},
		data() {
			return {
				sumList: {},
				bottomTitle: '分类筛选',
				queryTime: '',
				queryPoint: '',
				querySort: '',
				showPicker: false,
				timeRadios: [],
				sortRadios: [],
				show: false
			};
		},
		beforeMount() {
			this.getSum()
		},
		methods: {
			getSrc(ids) {
				let idArray = ids.split(',')
				let id = idArray[0]
				if ((typeof id) != undefined && id != '') {
					let _src = uni.$http.baseURL + '/file/download?fileId=' + id
					return _src
				}
			},
			async getSum() {
				let _push_form = {}
				_push_form.estateId = this.estateId
				_push_form.rootPartId = this.partId
				_push_form.issuesType = 1
				this.sumList = await _question.getQuestionEchart(_push_form)
			},
			query(data) {
				let _params = {}
				_params.queryEndTime = data[0].time.queryEndTime
				_params.queryStartTime = data[0].time.queryStartTime
				_params.rootPartId = data[1].rootPartId
				this.queryTime = data[0].text
				this.queryPoint = data[1].text
				this.querySort = data[2].text
				if (data[2].sort == 1) {
					_params.statusList = [1, 3, 4, 11]
				} else if (data[2].sort == 2) {
					_params.statusList = [2]
				} else {
					_params.statusList = [2, 1, 3, 4, 11]
				}
				_params.estateId = this.node.estateId
				this.fectchQuestion(_params)
				this.show = false
				console.log(data)
			},
			async fectchQuestion(para) {
				let _push_form = {}
				_push_form.rootPartId = para.rootPartId
				_push_form.estateId = para.estateId
				_push_form.statusList = para.statusList
				_push_form.issuesType = 1
				_params.queryEndTime = para.queryEndTime
				_params.queryStartTime = para.queryStartTime
				this.progressList = await _question.getQuestionList(_push_form)
			},
		}
	}
</script>

<style lang="scss" scoped>
	.charts-box {
		width: 100%;
		height: 300rpx;
	}

	.container {
		padding: 20rpx 30rpx;

		.tab-content {
			background-color: #FFFFFF;
			margin-top: 20rpx;
			border-radius: 20rpx;
			border: 1rpx solid #efefef;
			padding: 30rpx;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
		}
	}

	.title {
		margin-top: 20rpx;
		margin-left: 30rpx;
	}

	.pixs {
		display: flex;
		flex-wrap: wrap;

		.pix-box {
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			margin: 30rpx 0 0 30rpx;
			background: #FFFFFF;
			width: 335rpx;
			height: 345rpx;
			border-radius: 20rpx;

			.pix {
				width: 335rpx;
				height: 335rpx;
			}

			.buttom {
				width: 335rpx;
				height: 100rpx;
				display: flex;
				flex-direction: column;
				padding-left: 20rpx;
				padding-bottom: 17rpx;

				.photographer {
					margin-top: 18rpx;
					font-size: 28rpx;
					font-weight: 500;
					color: #333333;
				}

				.date {
					margin-top: 16rpx;
					font-size: 24rpx;
					font-weight: 500;
					color: #999999;
				}
			}

		}
	}
</style>
