<script setup>
import SerieCalculator from '../utils/SerieCalculator';
const props = defineProps(['n']);
const result = SerieCalculator.serie(props.n);
defineExpose({ result });
</script>
